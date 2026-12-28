<# :
@echo off
rem  Device performance widget for Windows: double-click to open. No install needed.
start "" powershell.exe -STA -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "$f='%~f0'; iex ((Get-Content -LiteralPath $f -Encoding UTF8) -join [char]10)"
exit /b
#>

# ---------------------------------------------------------------------------
#  أداء الجهاز — CPU / GPU / RAM widget (PowerShell + WPF, Windows 10/11)
# ---------------------------------------------------------------------------
$ErrorActionPreference = 'SilentlyContinue'
Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase

# only one widget at a time (startup + a double-click would otherwise open two)
$mtx = New-Object System.Threading.Mutex($false, 'Local\DeviceMonitorWidget')
if (-not $mtx.WaitOne(0)) { exit }

$cfgPath = Join-Path $env:APPDATA 'DeviceMonitor.json'
$cfg = @{ left = $null; top = $null; pin = $true; autostart = $true; theme = 'dark'; scale = 1.0; opacity = 1.0; desk = $true }
if (Test-Path $cfgPath) {
  try { $j = Get-Content $cfgPath -Raw | ConvertFrom-Json; foreach ($k in 'left','top','pin','autostart','theme','scale','opacity','desk') { if ($null -ne $j.$k) { $cfg[$k] = $j.$k } } } catch {}
}

# ---------- start with Windows: a fixed copy in %LOCALAPPDATA% + a shortcut in the Startup folder ----------
$appDir = Join-Path $env:LOCALAPPDATA 'DeviceMonitor'
$appCopy = Join-Path $appDir 'DeviceMonitor.cmd'
$lnkPath = Join-Path ([Environment]::GetFolderPath('Startup')) 'DeviceMonitor.lnk'
function Set-Autostart([bool]$on) {
  try {
    if ($on) {
      New-Item -ItemType Directory -Path $appDir -Force | Out-Null
      if ($f -and (Test-Path -LiteralPath $f) -and ((Resolve-Path -LiteralPath $f).Path -ne $appCopy)) { Copy-Item -LiteralPath $f -Destination $appCopy -Force }
      if (Test-Path -LiteralPath $appCopy) {
        $sc = (New-Object -ComObject WScript.Shell).CreateShortcut($lnkPath)
        $sc.TargetPath = $appCopy; $sc.WorkingDirectory = $appDir; $sc.WindowStyle = 7; $sc.Description = 'Device Monitor'; $sc.Save()
      }
    } else { Remove-Item -LiteralPath $lnkPath -Force }
  } catch {}
}
if ($cfg.autostart) { Set-Autostart $true }

# ---------- background reader (WMI class names are the same in every Windows language) ----------
$sync = [hashtable]::Synchronized(@{ run = $true; tick = 0; cpu = $null; gpu = $null; memUsed = 0; memTot = 0; vu = 0; vt = 0
  ct = $null; gt = $null; tsrc = ''; clean = $null; cpuName = ''; cores = 0; gpuName = ''; err = '' })

$worker = {
  param($sync)
  $ErrorActionPreference = 'SilentlyContinue'
  try {
    $c = Get-CimInstance Win32_Processor | Select-Object -First 1
    $sync.cpuName = (("$($c.Name)" -replace '\(R\)|\(TM\)|CPU|Processor|@.*$', '') -replace '\s+', ' ').Trim()
    $sync.cores = [int]$c.NumberOfLogicalProcessors
    $sync.gpuName = (@(Get-CimInstance Win32_VideoController | ForEach-Object { $_.Name }) -join ' / ')
    $vt = 0
    Get-ItemProperty 'HKLM:\SYSTEM\ControlSet001\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}\0*' | ForEach-Object {
      try { $q = [double]$_.'HardwareInformation.qwMemorySize'; if ($q -gt $vt) { $vt = $q } } catch {} }
    $sync.vt = $vt
  } catch { $sync.err = $_.Exception.Message }
  $smi = @((Get-Command nvidia-smi.exe -ErrorAction SilentlyContinue).Source, "$env:SystemRoot\System32\nvidia-smi.exe",
           "$env:ProgramFiles\NVIDIA Corporation\NVSMI\nvidia-smi.exe") | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
  # GPU temperature the way Task Manager reads it (D3DKMT adapter perf data, Windows 10 2004+ / 11; any GPU brand, no admin)
  try {
    if (-not ('DMKmt' -as [type])) {
      Add-Type -TypeDefinition @"
using System; using System.Runtime.InteropServices;
public static class DMKmt {
  [StructLayout(LayoutKind.Sequential)] struct AdapterInfo { public uint hAdapter; public uint LuidLow; public int LuidHigh; public uint NumOfSources; public int Precise; }
  [StructLayout(LayoutKind.Sequential)] struct Enum2 { public uint NumAdapters; public IntPtr pAdapters; }
  [StructLayout(LayoutKind.Sequential)] struct Query { public uint hAdapter; public int Type; public IntPtr pData; public uint Size; }
  [StructLayout(LayoutKind.Sequential)] struct PerfData { public uint PhysicalAdapterIndex; public ulong MemoryFrequency; public ulong MaxMemoryFrequency; public ulong MaxMemoryFrequencyOC; public ulong MemoryBandwidth; public ulong PCIEBandwidth; public uint FanRPM; public uint Power; public uint Temperature; public byte PowerStateOverride; }
  [DllImport("gdi32.dll")] static extern int D3DKMTEnumAdapters2(ref Enum2 e);
  [DllImport("gdi32.dll")] static extern int D3DKMTQueryAdapterInfo(ref Query q);
  static uint[] handles;
  static void Init() {
    handles = new uint[0];
    Enum2 e = new Enum2();
    D3DKMTEnumAdapters2(ref e);
    if (e.NumAdapters == 0) return;
    int sz = Marshal.SizeOf(typeof(AdapterInfo));
    IntPtr buf = Marshal.AllocHGlobal(sz * (int)e.NumAdapters);
    try {
      e.pAdapters = buf;
      if (D3DKMTEnumAdapters2(ref e) != 0) return;
      handles = new uint[e.NumAdapters];
      for (int i = 0; i < e.NumAdapters; i++) {
        AdapterInfo a = (AdapterInfo)Marshal.PtrToStructure(new IntPtr(buf.ToInt64() + i * sz), typeof(AdapterInfo));
        handles[i] = a.hAdapter;
      }
    } finally { Marshal.FreeHGlobal(buf); }
  }
  // Temperature sits at byte 56 of D3DKMT_ADAPTER_PERFDATA (tenths of a degree C). Newer drivers may want a
  // larger buffer than the 64-byte struct, so try a few sizes and keep the first one the driver accepts.
  static readonly int[] Sizes = { 64, 72, 80, 96, 128, 256 };
  static int goodSize = 0;
  static double ReadTemp(uint h, IntPtr p, int size, out int status) {
    for (int i = 0; i < 512; i++) Marshal.WriteByte(p, i, 0);
    Query q = new Query(); q.hAdapter = h; q.Type = 62; q.pData = p; q.Size = (uint)size;   // 62 = KMTQAITYPE_ADAPTERPERFDATA
    status = D3DKMTQueryAdapterInfo(ref q);
    if (status != 0) return -1;
    return (uint)Marshal.ReadInt32(p, 56) / 10.0;
  }
  public static double MaxTemp() {
    if (handles == null) Init();
    double best = -1;
    IntPtr p = Marshal.AllocHGlobal(512);
    try {
      foreach (uint h in handles) {
        int st;
        if (goodSize > 0) { double t = ReadTemp(h, p, goodSize, out st); if (t > 0 && t < 150 && t > best) best = t; continue; }
        foreach (int size in Sizes) {
          double t = ReadTemp(h, p, size, out st);
          if (st == 0) { if (t > 0 && t < 150) { goodSize = size; if (t > best) best = t; } break; }
        }
      }
    } finally { Marshal.FreeHGlobal(p); }
    return best;
  }
  // tries the nearby query types too, so a report shows which one this Windows/driver answers
  public static string Diag() {
    System.Text.StringBuilder sb = new System.Text.StringBuilder();
    try {
      Enum2 e = new Enum2(); int st = D3DKMTEnumAdapters2(ref e);
      sb.AppendFormat("enum=0x{0:X} n={1} ", st, e.NumAdapters);
      if (handles == null) Init();
      sb.AppendFormat("h={0} size={1}", handles.Length, Marshal.SizeOf(typeof(PerfData)));
      IntPtr p = Marshal.AllocHGlobal(512);
      try {
        foreach (uint h in handles) {
          sb.AppendFormat(" | {0:X}:", h);
          foreach (int size in Sizes) { int st2; double tt = ReadTemp(h, p, size, out st2); sb.AppendFormat(" s{0}={1}", size, st2 == 0 ? ("ok" + tt) : st2.ToString("X")); }
          for (int t = 58; t <= 66; t++) {
            for (int i = 0; i < 512; i++) Marshal.WriteByte(p, i, 0);
            Query q = new Query(); q.hAdapter = h; q.Type = t; q.pData = p; q.Size = (uint)Marshal.SizeOf(typeof(PerfData));
            int r = D3DKMTQueryAdapterInfo(ref q);
            if (r == 0) { PerfData pd = (PerfData)Marshal.PtrToStructure(p, typeof(PerfData)); sb.AppendFormat(" t{0}=ok(T{1},F{2},P{3})", t, pd.Temperature, pd.FanRPM, pd.Power); }
            else sb.AppendFormat(" t{0}={1:X}", t, r);
          }
        }
      } finally { Marshal.FreeHGlobal(p); }
    } catch (Exception ex) { sb.Append(" ex:" + ex.Message); }
    return sb.ToString();
  }
}
"@
    }
  } catch { $sync.kmtErr = $_.Exception.Message }
  try { $sync.gdiag = $(if ('DMKmt' -as [type]) { [DMKmt]::Diag() } else { 'no-type' }) } catch { $sync.gdiag = 'diag-failed: ' + $_.Exception.Message }
  $sync.smi = [string]$smi
  $n = 0
  while ($sync.run) {
    try {
      $p = (Get-CimInstance Win32_PerfFormattedData_Counters_ProcessorInformation -Filter "Name='_Total'").PercentProcessorUtility
      if ($null -eq $p) { $p = (Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'").PercentProcessorTime }
      if ($null -ne $p) { $sync.cpu = [math]::Min(100, [double]$p) }

      $os = Get-CimInstance Win32_OperatingSystem
      $sync.memTot = [double]$os.TotalVisibleMemorySize * 1024
      $sync.memUsed = $sync.memTot - [double]$os.FreePhysicalMemory * 1024

      $e = @(Get-CimInstance Win32_PerfFormattedData_GPUPerformanceCounters_GPUEngine)
      if ($e.Count) {
        $g = ($e | Group-Object { $_.Name -replace '^pid_\d+_', '' } | ForEach-Object { ($_.Group | Measure-Object UtilizationPercentage -Sum).Sum } | Measure-Object -Maximum).Maximum
        $sync.gpu = [math]::Min(100, [double]$g)
      } else { $sync.gpu = $null }
      $sync.vu = [double](@(Get-CimInstance Win32_PerfFormattedData_GPUPerformanceCounters_GPUAdapterMemory) | Measure-Object DedicatedUsage -Sum).Sum

      if ($n % 2 -eq 0) {
        # temperatures: LibreHardwareMonitor / OpenHardwareMonitor if one is running, else Windows' own sensors
        $ct = $null; $gt = $null; $src = ''
        foreach ($ns in 'root\LibreHardwareMonitor', 'root\OpenHardwareMonitor') {
          $sen = @(Get-CimInstance -Namespace $ns -ClassName Sensor -Filter "SensorType='Temperature'")
          if ($sen.Count) {
            $cs = @($sen | Where-Object { $_.Identifier -match 'cpu' })
            $pk = @($cs | Where-Object { $_.Name -match 'Package|Tctl|Tdie' })
            if ($pk.Count) { $ct = [double]$pk[0].Value } elseif ($cs.Count) { $ct = [double]($cs | Measure-Object Value -Maximum).Maximum }
            $gs = @($sen | Where-Object { $_.Identifier -match 'gpu' })
            $gc = @($gs | Where-Object { $_.Name -match 'Core|Edge' })
            if ($gc.Count) { $gt = [double]$gc[0].Value } elseif ($gs.Count) { $gt = [double]($gs | Measure-Object Value -Maximum).Maximum }
            $src = 'lhm'; break
          }
        }
        if ($null -eq $ct) {
          $z = @(Get-CimInstance Win32_PerfFormattedData_Counters_ThermalZoneInformation)
          if ($z.Count) {
            $k = ($z | ForEach-Object { if ($_.HighPrecisionTemperature) { $_.HighPrecisionTemperature / 10 } else { [double]$_.Temperature } } | Measure-Object -Maximum).Maximum
            if ($k -gt 200) { $ct = $k - 273.15; if (-not $src) { $src = 'acpi' } }
          }
        }
        if ($null -eq $gt -and ('DMKmt' -as [type])) { try { $v = [DMKmt]::MaxTemp(); if ($v -gt 0) { $gt = $v } } catch {} }
        if ($null -eq $gt -and $smi) {
          $o = & $smi --query-gpu=temperature.gpu --format=csv,noheader,nounits 2>$null
          if ($o) { $v = 0.0; if ([double]::TryParse((@($o)[0]).Trim(), [ref]$v)) { $gt = $v } }
        }
        if ($null -ne $ct -and ($ct -lt 5 -or $ct -gt 125)) { $ct = $null }
        if ($null -ne $gt -and ($gt -lt 5 -or $gt -gt 125)) { $gt = $null }
        $sync.ct = $ct; $sync.gt = $gt; $sync.tsrc = $src
      }
      $n++
      $sync.tick = $n
    } catch { $sync.err = $_.Exception.Message }
    Start-Sleep -Milliseconds 1000
  }
}
$rs = [runspacefactory]::CreateRunspace(); $rs.Open()
$bg = [powershell]::Create(); $bg.Runspace = $rs
[void]$bg.AddScript($worker).AddArgument($sync)
$bgHandle = $bg.BeginInvoke()

# ---------- clear RAM: ask every process we may open to give back its unused memory ----------
$cleanJob = {
  param($sync)
  $ErrorActionPreference = 'SilentlyContinue'
  try {
    if (-not ('DM.Mem' -as [type])) {
      Add-Type -Namespace DM -Name Mem -MemberDefinition '[DllImport("psapi.dll")] public static extern bool EmptyWorkingSet(System.IntPtr hProcess);'
    }
    $before = [double](Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory * 1024
    $ok = 0
    foreach ($p in Get-Process) { try { if ([DM.Mem]::EmptyWorkingSet($p.Handle)) { $ok++ } } catch {} }
    Start-Sleep -Milliseconds 800
    $after = [double](Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory * 1024
    $sync.clean = @{ freed = [math]::Max(0, $after - $before); n = $ok; err = '' }
  } catch { $sync.clean = @{ freed = 0; n = 0; err = $_.Exception.Message } }
}

# ---------- window ----------
[xml]$xaml = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="أداء الجهاز" SizeToContent="WidthAndHeight" WindowStyle="None" AllowsTransparency="True"
        Background="Transparent" ResizeMode="NoResize" Topmost="True" ShowInTaskbar="True"
        FlowDirection="RightToLeft" FontFamily="Segoe UI" UseLayoutRounding="True">
  <Window.Resources>
    <DrawingBrush x:Key="SaduBrush" TileMode="Tile" Viewport="0,0,16,10" ViewportUnits="Absolute" Stretch="Fill">
      <DrawingBrush.Drawing>
        <DrawingGroup>
          <GeometryDrawing Brush="#15100E" Geometry="M0,0 H16 V10 H0 Z"/>
          <GeometryDrawing Brush="#9E1B1B" Geometry="M0,10 L8,1.6 L16,10 Z"/>
          <GeometryDrawing Brush="#F3E9D7" Geometry="M8,4.4 L10.1,7.1 L8,9.8 L5.9,7.1 Z"/>
          <GeometryDrawing Brush="#15100E" Geometry="M8,6.2 L8.8,7.1 L8,8 L7.2,7.1 Z"/>
          <GeometryDrawing Brush="#D9B77E" Geometry="M0,0 H16 V1.3 H0 Z"/>
        </DrawingGroup>
      </DrawingBrush.Drawing>
    </DrawingBrush>
    <SolidColorBrush x:Key="Bg" Color="#11161B"/><SolidColorBrush x:Key="Bd" Color="#2A343B"/>
    <SolidColorBrush x:Key="Ink" Color="#EEF3F5"/><SolidColorBrush x:Key="Mut" Color="#8B979F"/>
    <SolidColorBrush x:Key="Track" Color="#1AFFFFFF"/><SolidColorBrush x:Key="Hover" Color="#1FFFFFFF"/>
    <SolidColorBrush x:Key="Panel" Color="#171E24"/><SolidColorBrush x:Key="PanelBd" Color="#232C33"/>
    <SolidColorBrush x:Key="BtnBg" Color="#1F7AA7FF"/><SolidColorBrush x:Key="BtnBd" Color="#557AA7FF"/>
    <SolidColorBrush x:Key="BtnHov" Color="#337AA7FF"/><SolidColorBrush x:Key="BtnInk" Color="#CFE0FF"/>
    <Style x:Key="Ico" TargetType="Button">
      <Setter Property="Width" Value="28"/><Setter Property="Height" Value="28"/><Setter Property="Cursor" Value="Hand"/>
      <Setter Property="Foreground" Value="{DynamicResource Mut}"/><Setter Property="FontSize" Value="14"/><Setter Property="Margin" Value="2,0,0,0"/>
      <Setter Property="Template"><Setter.Value>
        <ControlTemplate TargetType="Button">
          <Border x:Name="b" Background="Transparent" CornerRadius="8"><ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/></Border>
          <ControlTemplate.Triggers><Trigger Property="IsMouseOver" Value="True"><Setter TargetName="b" Property="Background" Value="{DynamicResource Hover}"/></Trigger></ControlTemplate.Triggers>
        </ControlTemplate>
      </Setter.Value></Setter>
    </Style>
    <Style x:Key="Lbl" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Ink}"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FontSize" Value="12.5"/><Setter Property="HorizontalAlignment" Value="Center"/></Style>
    <Style x:Key="Det" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Mut}"/><Setter Property="FontSize" Value="10.5"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="TextTrimming" Value="CharacterEllipsis"/><Setter Property="FlowDirection" Value="LeftToRight"/></Style>
    <Style x:Key="Tmp" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Mut}"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FontSize" Value="11"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/><Setter Property="Margin" Value="0,1,0,0"/></Style>
    <Style x:Key="Act" TargetType="Button">
      <Setter Property="Cursor" Value="Hand"/><Setter Property="Height" Value="36"/>
      <Setter Property="Template"><Setter.Value>
        <ControlTemplate TargetType="Button">
          <Border x:Name="b" Background="{DynamicResource BtnBg}" BorderBrush="{DynamicResource BtnBd}" BorderThickness="1" CornerRadius="10"><ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/></Border>
          <ControlTemplate.Triggers><Trigger Property="IsMouseOver" Value="True"><Setter TargetName="b" Property="Background" Value="{DynamicResource BtnHov}"/></Trigger></ControlTemplate.Triggers>
        </ControlTemplate>
      </Setter.Value></Setter>
    </Style>
    <Style x:Key="Pct" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Ink}"/><Setter Property="FontWeight" Value="Bold"/><Setter Property="FontSize" Value="20"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="VerticalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/></Style>
    <Style x:Key="BPc" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Ink}"/><Setter Property="FontWeight" Value="Bold"/><Setter Property="FontSize" Value="15"/><Setter Property="VerticalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/></Style>
    <Style x:Key="BTm" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Mut}"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FontSize" Value="11.5"/><Setter Property="VerticalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/><Setter Property="Margin" Value="0,0,8,0"/></Style>
    <Style x:Key="BLb" TargetType="TextBlock"><Setter Property="Foreground" Value="{DynamicResource Ink}"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FontSize" Value="12.5"/><Setter Property="VerticalAlignment" Value="Center"/></Style>
  </Window.Resources>
  <Border x:Name="Card" Margin="8" CornerRadius="16" Background="{DynamicResource Bg}" BorderBrush="{DynamicResource Bd}" BorderThickness="1" Padding="14,10,14,12">
    <Border.LayoutTransform><ScaleTransform x:Name="Zoom" ScaleX="1" ScaleY="1"/></Border.LayoutTransform>
    <StackPanel>
      <Border x:Name="BandTop" Height="10" CornerRadius="2" Margin="0,2,0,8" Visibility="Collapsed" Background="{StaticResource SaduBrush}"/>
      <DockPanel x:Name="Head" Background="Transparent" Margin="0,0,0,8">
        <Button x:Name="BClose" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="إغلاق" FontFamily="Segoe MDL2 Assets" FontSize="11" Content="&#xE711;"/>
        <Button x:Name="BPin" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="فوق كل النوافذ" FontFamily="Segoe MDL2 Assets" FontSize="13" Content="&#xE718;"/>
        <Button x:Name="BMenu" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="التصميم والحجم والشفافية" FontFamily="Segoe MDL2 Assets" FontSize="13" Content="&#xE790;"/>
        <StackPanel Orientation="Horizontal" VerticalAlignment="Center">
          <TextBlock Text="أداء الجهاز" Foreground="{DynamicResource Ink}" FontWeight="Bold" FontSize="14"/>
          <Ellipse x:Name="Live" Width="7" Height="7" Fill="#8B979F" Margin="7,2,0,0"/>
        </StackPanel>
      </DockPanel>

      <UniformGrid x:Name="Rings" Columns="3">
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="{DynamicResource Track}" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcCpu" Stroke="#3FC6CC" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <StackPanel VerticalAlignment="Center"><TextBlock x:Name="PCpu" Style="{StaticResource Pct}" Text="—"/><TextBlock x:Name="TCpu" Style="{StaticResource Tmp}" Text=""/></StackPanel>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="المعالج" Margin="0,4,0,0"/>
          <TextBlock x:Name="DCpu" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="{DynamicResource Track}" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcGpu" Stroke="#FF8A5B" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <StackPanel VerticalAlignment="Center"><TextBlock x:Name="PGpu" Style="{StaticResource Pct}" Text="—"/><TextBlock x:Name="TGpu" Style="{StaticResource Tmp}" Text=""/></StackPanel>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="كرت الشاشة" Margin="0,4,0,0"/>
          <TextBlock x:Name="DGpu" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="{DynamicResource Track}" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcRam" Stroke="#7AA7FF" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <TextBlock x:Name="PRam" Style="{StaticResource Pct}" Text="—"/>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="الذاكرة" Margin="0,4,0,0"/>
          <TextBlock x:Name="DRam" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
      </UniformGrid>

      <UniformGrid x:Name="Bars" Columns="1" Visibility="Collapsed">
        <StackPanel Margin="4,3,4,5">
          <DockPanel>
            <TextBlock DockPanel.Dock="Left" Style="{StaticResource BLb}" Text="المعالج"/>
            <TextBlock x:Name="BPCpu" DockPanel.Dock="Right" Style="{StaticResource BPc}" Text="—"/>
            <TextBlock x:Name="BTCpu" DockPanel.Dock="Right" Style="{StaticResource BTm}" Text=""/>
            <TextBlock/>
          </DockPanel>
          <Grid Height="8" Margin="0,5,0,0">
            <Border CornerRadius="4" Background="{DynamicResource Track}"/>
            <Border x:Name="BFCpu" CornerRadius="4" Background="#3FC6CC" RenderTransformOrigin="0,0.5"/>
          </Grid>
          <TextBlock x:Name="BDCpu" Style="{StaticResource Det}" HorizontalAlignment="Right" Margin="0,3,0,0" Text=" "/>
        </StackPanel>
        <StackPanel Margin="4,3,4,5">
          <DockPanel>
            <TextBlock DockPanel.Dock="Left" Style="{StaticResource BLb}" Text="كرت الشاشة"/>
            <TextBlock x:Name="BPGpu" DockPanel.Dock="Right" Style="{StaticResource BPc}" Text="—"/>
            <TextBlock x:Name="BTGpu" DockPanel.Dock="Right" Style="{StaticResource BTm}" Text=""/>
            <TextBlock/>
          </DockPanel>
          <Grid Height="8" Margin="0,5,0,0">
            <Border CornerRadius="4" Background="{DynamicResource Track}"/>
            <Border x:Name="BFGpu" CornerRadius="4" Background="#FF8A5B" RenderTransformOrigin="0,0.5"/>
          </Grid>
          <TextBlock x:Name="BDGpu" Style="{StaticResource Det}" HorizontalAlignment="Right" Margin="0,3,0,0" Text=" "/>
        </StackPanel>
        <StackPanel Margin="4,3,4,5">
          <DockPanel>
            <TextBlock DockPanel.Dock="Left" Style="{StaticResource BLb}" Text="الذاكرة"/>
            <TextBlock x:Name="BPRam" DockPanel.Dock="Right" Style="{StaticResource BPc}" Text="—"/>
            <TextBlock/>
          </DockPanel>
          <Grid Height="8" Margin="0,5,0,0">
            <Border CornerRadius="4" Background="{DynamicResource Track}"/>
            <Border x:Name="BFRam" CornerRadius="4" Background="#7AA7FF" RenderTransformOrigin="0,0.5"/>
          </Grid>
          <TextBlock x:Name="BDRam" Style="{StaticResource Det}" HorizontalAlignment="Right" Margin="0,3,0,0" Text=" "/>
        </StackPanel>
      </UniformGrid>

      <Border x:Name="ChartBox" Background="{DynamicResource Panel}" BorderBrush="{DynamicResource PanelBd}" BorderThickness="1" CornerRadius="12" Padding="8,8,8,4" Margin="0,12,0,0">
        <StackPanel>
          <Canvas x:Name="Chart" Height="56" FlowDirection="LeftToRight" ClipToBounds="True">
            <Polyline x:Name="LRam" Stroke="#7AA7FF" StrokeThickness="1.7" StrokeLineJoin="Round"/>
            <Polyline x:Name="LGpu" Stroke="#FF8A5B" StrokeThickness="1.7" StrokeLineJoin="Round"/>
            <Polyline x:Name="LCpu" Stroke="#3FC6CC" StrokeThickness="1.7" StrokeLineJoin="Round"/>
          </Canvas>
          <DockPanel Margin="0,2,0,0" FlowDirection="LeftToRight">
            <TextBlock Text="قبل دقيقة" Foreground="{DynamicResource Mut}" FontSize="10" DockPanel.Dock="Left"/>
            <TextBlock Text="الآن" Foreground="{DynamicResource Mut}" FontSize="10" HorizontalAlignment="Right"/>
          </DockPanel>
        </StackPanel>
      </Border>

      <Button x:Name="BClean" Style="{StaticResource Act}" Margin="0,10,0,0" ToolTip="يطلب من البرامج تفرّغ الذاكرة اللي ما تستخدمها">
        <TextBlock x:Name="CleanTxt" Text="تنظيف الرام" Foreground="{DynamicResource BtnInk}" FontWeight="SemiBold" FontSize="13"/>
      </Button>
      <TextBlock x:Name="Foot" Foreground="{DynamicResource Mut}" FontSize="10.5" HorizontalAlignment="Center" Margin="0,10,0,0" TextTrimming="CharacterEllipsis" FlowDirection="LeftToRight"/>
      <TextBlock x:Name="Note" Foreground="#FF8A5B" FontSize="11" HorizontalAlignment="Center" TextWrapping="Wrap" TextAlignment="Center" Margin="0,6,0,0" Visibility="Collapsed"/>
      <Border x:Name="BandBot" Height="10" CornerRadius="2" Margin="0,10,0,0" Visibility="Collapsed" Background="{StaticResource SaduBrush}" RenderTransformOrigin="0.5,0.5">
        <Border.RenderTransform><ScaleTransform ScaleY="-1"/></Border.RenderTransform>
      </Border>
    </StackPanel>
  </Border>
</Window>
'@

$win = [Windows.Markup.XamlReader]::Load((New-Object System.Xml.XmlNodeReader $xaml))
$ui = @{}
foreach ($n in 'Card','Zoom','BandTop','BandBot','Head','BClose','BPin','BMenu','Live','TCpu','TGpu','BClean','CleanTxt','ArcCpu','ArcGpu','ArcRam','PCpu','PGpu','PRam','DCpu','DGpu','DRam',
               'Rings','Bars','BPCpu','BPGpu','BPRam','BTCpu','BTGpu','BFCpu','BFGpu','BFRam','BDCpu','BDGpu','BDRam',
               'ChartBox','Chart','LCpu','LGpu','LRam','Foot','Note') { $ui[$n] = $win.FindName($n) }

$inv = [Globalization.CultureInfo]::InvariantCulture
$bc = New-Object System.Windows.Media.BrushConverter
$col = @{ Cpu = '#3FC6CC'; Gpu = '#FF8A5B'; Ram = '#7AA7FF'; Hot = '#FF5D5D'; Warn = '#FFC24B'; Ok = '#4ADE80'; Mut = '#8B979F'; Ink = '#EEF3F5' }
function Brush($hex) { $bc.ConvertFromString($hex) }
$hist = @{ Cpu = New-Object System.Collections.Generic.List[double]; Gpu = New-Object System.Collections.Generic.List[double]; Ram = New-Object System.Collections.Generic.List[double] }
$last = @{ Cpu = $null; Gpu = $null; Ram = $null }
$lastT = @{ Cpu = $null; Gpu = $null }

# ---------- designs: layout (rings / bars / strip) + colours ----------
$base = @{ layout = 'rings'; width = 334; radius = 16; glow = $false; shadow = 0.45; band = $false
  Bg = '#11161B'; Bd = '#2A343B'; Ink = '#EEF3F5'; Mut = '#8B979F'; Track = '#1AFFFFFF'; Hover = '#1FFFFFFF'; Panel = '#171E24'; PanelBd = '#232C33'
  Cpu = '#3FC6CC'; Gpu = '#FF8A5B'; Ram = '#7AA7FF'; Hot = '#FF5D5D'; Warn = '#FFC24B'; Ok = '#4ADE80' }
$themes = [ordered]@{
  dark  = @{ name = 'داكن (الأصلي)' }
  light = @{ name = 'فاتح'; shadow = 0.22; Bg = '#FFFFFF'; Bd = '#DCE2E7'; Ink = '#1B232A'; Mut = '#66727B'; Track = '#14000000'; Hover = '#12000000'
             Panel = '#F3F6F8'; PanelBd = '#E2E7EB'; Cpu = '#0B8A91'; Gpu = '#E0612E'; Ram = '#3B6FE0'; Hot = '#DC2626'; Warn = '#D97706'; Ok = '#16A34A' }
  neon  = @{ name = 'نيون'; glow = $true; radius = 18; Bg = '#05060A'; Bd = '#5500F0FF'; Ink = '#F2FBFF'; Mut = '#7C8AA0'; Track = '#14FFFFFF'
             Panel = '#0A0D15'; PanelBd = '#3300F0FF'; Cpu = '#00F0FF'; Gpu = '#FF2BD6'; Ram = '#B4FF39'; Hot = '#FF3B5C'; Ok = '#39FF9C' }
  glass = @{ name = 'زجاجي (أشرطة)'; layout = 'bars'; width = 300; radius = 20; shadow = 0.3; Bg = '#8C1A2430'; Bd = '#55FFFFFF'; Ink = '#FFFFFF'; Mut = '#D2DBE2'
             Track = '#2EFFFFFF'; Hover = '#26FFFFFF'; Panel = '#1AFFFFFF'; PanelBd = '#2EFFFFFF'; Cpu = '#62ECF2'; Gpu = '#FFA984'; Ram = '#A3C0FF' }
  sadu  = @{ name = 'السدو'; layout = 'bars'; width = 300; radius = 12; band = $true; Bg = '#F51A1210'; Bd = '#9E1B1B'; Ink = '#F6EEDF'; Mut = '#B8A585'
             Track = '#33F3E9D7'; Hover = '#26F3E9D7'; Panel = '#22100B'; PanelBd = '#669E1B1B'; Cpu = '#D23A2C'; Gpu = '#E0B46A'; Ram = '#F3E9D7'
             Hot = '#FF4A3D'; Warn = '#E3872D'; Ok = '#D9B77E' }
  gold  = @{ name = 'ذهبي'; Bg = '#F2111111'; Bd = '#99D4AF37'; Ink = '#FFF4D6'; Mut = '#A89A70'; Track = '#22D4AF37'; Hover = '#1FD4AF37'; Panel = '#17150F'
             PanelBd = '#40D4AF37'; Cpu = '#D4AF37'; Gpu = '#F0A030'; Ram = '#E8D9A8'; Ok = '#D4AF37' }
  strip = @{ name = 'شريط مختصر'; layout = 'strip'; width = 600; radius = 14; Bg = '#F2101418' }
}

function Gb([double]$b) { if ($b -ge 1e10) { [string]::Format($inv, '{0:0} GB', $b / 1GB) } else { [string]::Format($inv, '{0:0.0} GB', $b / 1GB) } }
function Mb([double]$b) { if ($b -ge 1GB) { [string]::Format($inv, '{0:0.0} GB', $b / 1GB) } else { [string]::Format($inv, '{0:0} MB', $b / 1MB) } }

function Arc([double]$pct) {
  $pct = [math]::Max(0, [math]::Min(99.9, $pct))
  $r = 38.0; $cx = 42.0; $cy = 42.0
  $a = $pct / 100 * 2 * [math]::PI
  $x = $cx + $r * [math]::Sin($a); $y = $cy - $r * [math]::Cos($a)
  $large = if ($pct -gt 50) { 1 } else { 0 }
  [System.Windows.Media.Geometry]::Parse([string]::Format($inv, 'M {0},{1} A {2},{2} 0 {3} 1 {4:0.##},{5:0.##}', $cx, ($cy - $r), $r, $large, $x, $y))
}

# draw one metric (ring + bar) from its last value; used on every tick and after a design change
function Paint-Gauge($k) {
  $g = $last[$k]; if ($null -eq $g) { return }
  if ($null -ne $g.d) { $ui["D$k"].Text = $g.d; $ui["BD$k"].Text = $g.d }
  $p = $ui["P$k"]; $bp = $ui["BP$k"]; $f = $ui["BF$k"]
  if ($null -eq $g.v) {
    $p.Text = 'غير متاح'; $p.FontSize = 12; $p.Foreground = Brush $col.Mut; $ui["Arc$k"].Data = $null
    $bp.Text = 'غير متاح'; $bp.FontSize = 12; $bp.Foreground = Brush $col.Mut
    $f.RenderTransform = New-Object System.Windows.Media.ScaleTransform(0, 1); return
  }
  $v = $g.v; $txt = [string]::Format($inv, '{0:0}%', $v)
  $c = Brush $(if ($v -ge 90) { $col.Hot } else { $col[$k] })
  $p.Text = $txt; $p.FontSize = 20; $p.Foreground = Brush $col.Ink
  $ui["Arc$k"].Data = Arc $v; $ui["Arc$k"].Stroke = $c
  $bp.Text = $txt; $bp.FontSize = 15; $bp.Foreground = Brush $col.Ink
  $f.Background = $c; $f.RenderTransform = New-Object System.Windows.Media.ScaleTransform(([math]::Max(0.02, $v / 100)), 1)
}
function Set-Gauge($k, $v, $detail) {
  if ($null -ne $v) { $v = [math]::Max(0, [math]::Min(100, [double]$v)); $h = $hist[$k]; $h.Add($v); if ($h.Count -gt 60) { $h.RemoveAt(0) } }
  $last[$k] = @{ v = $v; d = $detail }
  Paint-Gauge $k
}

function Draw-Chart {
  if ($ui.ChartBox.Visibility -ne 'Visible') { return }
  $w = $ui.Chart.ActualWidth; if ($w -le 0) { $w = 290 }
  $hgt = 56.0
  foreach ($k in 'Cpu','Gpu','Ram') {
    $h = $hist[$k]; $pts = New-Object System.Windows.Media.PointCollection
    $off = 60 - $h.Count
    for ($i = 0; $i -lt $h.Count; $i++) { $pts.Add((New-Object System.Windows.Point ((($off + $i) * $w / 59), ($hgt - 1 - $h[$i] * ($hgt - 2) / 100)))) }
    $ui["L$k"].Points = $pts
  }
}

function Set-Temp($k, $t) {
  $lastT[$k] = $t
  foreach ($tb in $ui["T$k"], $ui["BT$k"]) {
    if ($null -eq $t) { $tb.Text = ''; continue }
    $tb.Text = [string]::Format($inv, '{0:0}°C', $t)
    $tb.Foreground = Brush $(if ($t -ge 85) { $col.Hot } elseif ($t -ge 70) { $col.Warn } else { $col.Ok })
  }
}

function Show-Note($text, [int]$sec) { $ui.Note.Text = $text; $ui.Note.Visibility = 'Visible'; $script:noteUntil = (Get-Date).AddSeconds($sec) }

function New-Glow($hex) {
  $e = New-Object System.Windows.Media.Effects.DropShadowEffect
  $e.Color = [System.Windows.Media.ColorConverter]::ConvertFromString($hex); $e.ShadowDepth = 0; $e.BlurRadius = 14; $e.Opacity = 0.95; $e
}

function Apply-Theme($id) {
  if (-not $themes.Contains($id)) { $id = 'dark' }
  $script:theme = $id
  $t = $base.Clone(); foreach ($k in $themes[$id].Keys) { $t[$k] = $themes[$id][$k] }
  foreach ($k in 'Cpu','Gpu','Ram','Ink','Mut','Hot','Warn','Ok') { $col[$k] = $t[$k] }
  foreach ($k in 'Bg','Bd','Ink','Mut','Track','Hover','Panel','PanelBd') { $win.Resources[$k] = Brush $t[$k] }
  $rh = $t.Ram.Substring(1)
  $win.Resources['BtnBg'] = Brush "#1F$rh"; $win.Resources['BtnBd'] = Brush "#66$rh"; $win.Resources['BtnHov'] = Brush "#38$rh"; $win.Resources['BtnInk'] = Brush $t.Ram

  $L = $t.layout
  $ui.Rings.Visibility = $(if ($L -eq 'rings') { 'Visible' } else { 'Collapsed' })
  $ui.Bars.Visibility = $(if ($L -eq 'rings') { 'Collapsed' } else { 'Visible' })
  $ui.Bars.Columns = $(if ($L -eq 'strip') { 3 } else { 1 })
  foreach ($n in 'ChartBox','BClean','Foot') { $ui[$n].Visibility = $(if ($L -eq 'strip') { 'Collapsed' } else { 'Visible' }) }
  $ui.Head.Margin = $(if ($L -eq 'strip') { New-Object System.Windows.Thickness(0, 0, 0, 2) } else { New-Object System.Windows.Thickness(0, 0, 0, 8) })
  $ui.Card.Padding = $(if ($L -eq 'strip') { New-Object System.Windows.Thickness(12, 6, 12, 8) } else { New-Object System.Windows.Thickness(14, 10, 14, 12) })
  $ui.Card.Width = $t.width
  $ui.Card.CornerRadius = New-Object System.Windows.CornerRadius($t.radius)
  $sh = New-Object System.Windows.Media.Effects.DropShadowEffect; $sh.BlurRadius = 18; $sh.ShadowDepth = 3; $sh.Opacity = $t.shadow
  if ($t.glow) { $sh.Color = [System.Windows.Media.ColorConverter]::ConvertFromString('#00F0FF'); $sh.ShadowDepth = 0; $sh.BlurRadius = 22; $sh.Opacity = 0.35 }
  $ui.Card.Effect = $sh
  $bv = $(if ($t.band) { 'Visible' } else { 'Collapsed' }); $ui.BandTop.Visibility = $bv; $ui.BandBot.Visibility = $bv

  foreach ($k in 'Cpu','Gpu','Ram') {
    $ui["L$k"].Stroke = Brush $col[$k]
    $ui["Arc$k"].Effect = $(if ($t.glow) { New-Glow $col[$k] } else { $null })
    $ui["BF$k"].Effect = $(if ($t.glow) { New-Glow $col[$k] } else { $null })
    Paint-Gauge $k
  }
  Set-Temp 'Cpu' $lastT.Cpu; Set-Temp 'Gpu' $lastT.Gpu
  Draw-Chart
  Set-PinLook
  Update-Checks
}

function Set-Scale([double]$s) {
  $s = [math]::Round([math]::Max(0.6, [math]::Min(2.0, $s)), 2)
  $cfg.scale = $s; $ui.Zoom.ScaleX = $s; $ui.Zoom.ScaleY = $s
  Update-Checks
}
function Set-Opacity([double]$o) {
  $o = [math]::Max(0.3, [math]::Min(1.0, $o))
  $cfg.opacity = $o; $ui.Card.Opacity = $o
  Update-Checks
}

$script:lastTick = -1
$script:startAt = Get-Date
function Update-UI {
  if ($script:noteUntil -and (Get-Date) -gt $script:noteUntil) { $ui.Note.Visibility = 'Collapsed'; $script:noteUntil = $null }
  if ($script:cleaning -and $sync.clean) {
    $r = $sync.clean; $script:cleaning = $false
    $msg = $(if ($r.err) { 'ما قدرت أنظّف' } elseif ($r.freed -ge 50MB) { 'تم ✓  تحرر ' + (Mb $r.freed) } else { 'تم ✓  الذاكرة نظيفة أصلاً' })
    $ui.CleanTxt.Text = $msg
    if ($ui.BClean.Visibility -ne 'Visible') { Show-Note $msg 5 }
    $script:cleanReset = (Get-Date).AddSeconds(5)
    try { $script:cps.Dispose(); $script:crs.Close() } catch {}
  }
  if ($script:cleanReset -and (Get-Date) -gt $script:cleanReset) { $ui.CleanTxt.Text = 'تنظيف الرام'; $script:cleanReset = $null }
  if ($sync.tick -eq $script:lastTick) {
    if ($script:lastTick -le 0 -and ((Get-Date) - $script:startAt).TotalSeconds -gt 15) {
      Show-Note ('ما وصلت أرقام من ويندوز' + $(if ($sync.err) { ': ' + $sync.err } else { '' })) 3
    }
    return
  }
  $script:lastTick = $sync.tick
  $ui.Live.Fill = Brush '#4ADE80'
  Set-Gauge 'Cpu' $sync.cpu $(if ($sync.cores) { "$($sync.cores) أنوية" } else { ' ' })
  $vd = ' '
  if ($sync.vu -gt 0) { $vd = 'VRAM ' + [string]::Format($inv, '{0:0.0}', $sync.vu / 1GB) + $(if ($sync.vt -gt 0) { '/' + (Gb $sync.vt) } else { ' GB' }) }
  Set-Gauge 'Gpu' $sync.gpu $vd
  if ($sync.memTot -gt 0) { Set-Gauge 'Ram' ($sync.memUsed / $sync.memTot * 100) ((Gb $sync.memUsed) + ' / ' + (Gb $sync.memTot)) }
  Draw-Chart
  Set-Temp 'Cpu' $sync.ct; Set-Temp 'Gpu' $sync.gt
  $ui.Foot.Text = (@($sync.cpuName, $sync.gpuName) | Where-Object { $_ }) -join '  ·  '
  $win.Title = 'أداء الجهاز — CPU ' + $ui.PCpu.Text
}

# ---------- controls ----------
function Save-Cfg {
  try {
    @{ left = $win.Left; top = $win.Top; pin = [bool]$cfg.pin; autostart = [bool]$cfg.autostart; desk = [bool]$cfg.desk
       theme = $script:theme; scale = [double]$cfg.scale; opacity = [double]$cfg.opacity } | ConvertTo-Json | Set-Content $cfgPath -Encoding UTF8
  } catch {}
}
function Set-PinLook { $ui.BPin.Foreground = Brush $(if ($win.Topmost) { $col.Cpu } else { $col.Mut }) }
function Start-Clean {
  if ($script:cleaning) { return }
  $script:cleaning = $true; $script:cleanReset = $null; $sync.clean = $null
  $ui.CleanTxt.Text = 'جارٍ التنظيف…'
  if ($ui.BClean.Visibility -ne 'Visible') { Show-Note 'جارٍ تنظيف الرام…' 30 }
  $script:crs = [runspacefactory]::CreateRunspace(); $script:crs.Open()
  $script:cps = [powershell]::Create(); $script:cps.Runspace = $script:crs
  [void]$script:cps.AddScript($cleanJob).AddArgument($sync); [void]$script:cps.BeginInvoke()
}

# menu: design / size / transparency / clear RAM / start with Windows / diag / close
function New-MI($header) { $m = New-Object System.Windows.Controls.MenuItem; $m.Header = $header; $m }
$menu = New-Object System.Windows.Controls.ContextMenu; $menu.FlowDirection = 'RightToLeft'

$miTheme = New-MI 'التصميم'
foreach ($id in $themes.Keys) {
  $m = New-MI $themes[$id].name; $m.Tag = $id; $m.IsCheckable = $true
  $m.Add_Click({ Apply-Theme $this.Tag; Save-Cfg }); [void]$miTheme.Items.Add($m)
}
$miSize = New-MI 'الحجم'
foreach ($s in 0.75, 0.9, 1.0, 1.15, 1.3, 1.5, 1.75) {
  $m = New-MI ([string]::Format($inv, '{0:0}%', $s * 100)); $m.Tag = [double]$s; $m.IsCheckable = $true
  $m.Add_Click({ Set-Scale $this.Tag; Save-Cfg }); [void]$miSize.Items.Add($m)
}
[void]$miSize.Items.Add((New-Object System.Windows.Controls.Separator))
$m = New-MI 'أو: Ctrl + عجلة الماوس فوق الويدجت'; $m.IsEnabled = $false; [void]$miSize.Items.Add($m)
$miOp = New-MI 'الشفافية'
foreach ($o in 1.0, 0.85, 0.7, 0.5) {
  $m = New-MI $(if ($o -ge 1) { 'بدون شفافية (100%)' } else { [string]::Format($inv, '{0:0}%', $o * 100) }); $m.Tag = [double]$o; $m.IsCheckable = $true
  $m.Add_Click({ Set-Opacity $this.Tag; Save-Cfg }); [void]$miOp.Items.Add($m)
}
function Update-Checks {
  foreach ($m in $miTheme.Items) { $m.IsChecked = ($m.Tag -eq $script:theme) }
  foreach ($m in $miSize.Items) { if ($m -is [System.Windows.Controls.MenuItem] -and $null -ne $m.Tag) { $m.IsChecked = ([math]::Abs($m.Tag - [double]$cfg.scale) -lt 0.001) } }
  foreach ($m in $miOp.Items) { $m.IsChecked = ([math]::Abs($m.Tag - [double]$cfg.opacity) -lt 0.001) }
}
$miClean = New-MI 'تنظيف الرام'; $miClean.Add_Click({ Start-Clean })
$miAuto = New-MI 'يشتغل مع تشغيل الجهاز'; $miAuto.IsCheckable = $true; $miAuto.IsChecked = [bool]$cfg.autostart
$miAuto.Add_Click({ $cfg.autostart = $miAuto.IsChecked; Set-Autostart $cfg.autostart; Save-Cfg })
$miDiag = New-MI 'نسخ تشخيص الحرارة'
$miDiag.Add_Click({
  $os = Get-CimInstance Win32_OperatingSystem
  $txt = "DeviceMonitor diag`r`nWindows: $($os.Caption) $($os.Version)`r`nGPU: $($sync.gpuName)`r`nCPU: $($sync.cpuName)`r`nct=$($sync.ct) gt=$($sync.gt) src=$($sync.tsrc)`r`nsmi=$($sync.smi)`r`nkmtErr=$($sync.kmtErr)`r`nkmt: $($sync.gdiag)"
  try { [System.Windows.Clipboard]::SetText($txt); Show-Note 'نسخت التشخيص، الصقه في المحادثة' 6 } catch {}
})
$miClose = New-MI 'إغلاق'; $miClose.Add_Click({ $win.Close() })
$miDesk = New-MI 'على سطح المكتب فقط (خلف البرامج، بكل الشاشات الافتراضية)'; $miDesk.IsCheckable = $true
$miDesk.Add_Click({ Set-DesktopMode $miDesk.IsChecked; Save-Cfg })
foreach ($x in $miTheme, $miSize, $miOp, $miDesk, (New-Object System.Windows.Controls.Separator), $miClean, $miAuto, $miDiag, (New-Object System.Windows.Controls.Separator), $miClose) { [void]$menu.Items.Add($x) }
$win.ContextMenu = $menu

# ---------- desktop mode: sit behind every program window, stay up on Win+D and on every virtual desktop ----------
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class DMDesk {
  public static bool On;
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindow(string c, string n);
  [DllImport("user32.dll", EntryPoint = "SetWindowLongPtrW")] static extern IntPtr SetWLP(IntPtr h, int i, IntPtr v);
  [DllImport("user32.dll", EntryPoint = "SetWindowLongW")] static extern int SetWL(IntPtr h, int i, int v);
  [DllImport("user32.dll", EntryPoint = "GetWindowLongPtrW")] static extern IntPtr GetWLP(IntPtr h, int i);
  [DllImport("user32.dll", EntryPoint = "GetWindowLongW")] static extern int GetWL(IntPtr h, int i);
  [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint f);
  static void Set(IntPtr h, int i, IntPtr v) { if (IntPtr.Size == 8) SetWLP(h, i, v); else SetWL(h, i, v.ToInt32()); }
  static long Get(IntPtr h, int i) { return IntPtr.Size == 8 ? GetWLP(h, i).ToInt64() : GetWL(h, i); }
  // tool window = no taskbar button, no Alt+Tab, shown on every virtual desktop; owner = the desktop (Progman) = survives Win+D
  public static void Apply(IntPtr h, bool on) {
    On = on;
    long ex = Get(h, -20);
    ex = on ? ((ex | 0x80L) & ~0x40000L) : (ex & ~0x80L);
    Set(h, -20, new IntPtr(ex));
    Set(h, -8, on ? FindWindow("Progman", null) : IntPtr.Zero);
    SetWindowPos(h, on ? new IntPtr(1) : IntPtr.Zero, 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0010 | 0x0020);
  }
  [StructLayout(LayoutKind.Sequential)] struct WINDOWPOS { public IntPtr hwnd; public IntPtr after; public int x, y, cx, cy; public uint flags; }
  // whenever Windows wants to raise the widget (a click, a drag), keep it at the bottom instead
  public static IntPtr Hook(IntPtr hwnd, int msg, IntPtr w, IntPtr l, ref bool handled) {
    if (On && msg == 0x46 && l != IntPtr.Zero) {
      WINDOWPOS p = (WINDOWPOS)Marshal.PtrToStructure(l, typeof(WINDOWPOS));
      if ((p.flags & 0x4) == 0) { p.after = new IntPtr(1); Marshal.StructureToPtr(p, l, false); }
    }
    return IntPtr.Zero;
  }
}
'@
function Set-DesktopMode([bool]$on) {
  $cfg.desk = $on; $miDesk.IsChecked = $on
  $win.Topmost = $(if ($on) { $false } else { [bool]$cfg.pin })
  $ui.BPin.Visibility = $(if ($on) { 'Collapsed' } else { 'Visible' })
  if ($script:hwnd) { try { [DMDesk]::Apply($script:hwnd, $on) } catch {} }
  Set-PinLook
}
$win.Add_SourceInitialized({
  try {
    $script:hwnd = (New-Object System.Windows.Interop.WindowInteropHelper $win).Handle
    $script:hookDel = [Delegate]::CreateDelegate([System.Windows.Interop.HwndSourceHook], [DMDesk].GetMethod('Hook'))
    [System.Windows.Interop.HwndSource]::FromHwnd($script:hwnd).AddHook($script:hookDel)
    if ($cfg.desk) { [DMDesk]::Apply($script:hwnd, $true) }
  } catch {}
})

$win.Topmost = [bool]$cfg.pin
Apply-Theme $cfg.theme
Set-Scale $cfg.scale
Set-Opacity $cfg.opacity
Set-DesktopMode ([bool]$cfg.desk)

$ui.Head.Add_MouseLeftButtonDown({ try { $win.DragMove() } catch {} })
$ui.BClose.Add_Click({ $win.Close() })
$ui.BPin.Add_Click({ $cfg.pin = -not $win.Topmost; $win.Topmost = $cfg.pin; Set-PinLook; Save-Cfg })
$ui.BMenu.Add_Click({ $menu.PlacementTarget = $ui.BMenu; $menu.Placement = 'Bottom'; $menu.IsOpen = $true })
$ui.BClean.Add_Click({ Start-Clean })
$win.Add_PreviewMouseWheel({
  param($s, $e)
  if (([System.Windows.Input.Keyboard]::Modifiers -band [System.Windows.Input.ModifierKeys]::Control) -ne 0) {
    Set-Scale ([double]$cfg.scale + $(if ($e.Delta -gt 0) { 0.05 } else { -0.05 })); Save-Cfg; $e.Handled = $true
  }
})

$win.Add_Loaded({
  $wa = [System.Windows.SystemParameters]::WorkArea
  if ($null -ne $cfg.left -and $cfg.left -ge $wa.Left -and $cfg.left -lt $wa.Right - 60 -and $cfg.top -ge $wa.Top -and $cfg.top -lt $wa.Bottom - 60) {
    $win.Left = $cfg.left; $win.Top = $cfg.top
  } else {
    $win.Left = $wa.Right - $win.ActualWidth - 8; $win.Top = $wa.Bottom - $win.ActualHeight - 8
  }
  $script:placed = $true
})
# keep the widget on screen when a bigger size or the wide strip would push it off the edge
$win.Add_SizeChanged({
  if (-not $script:placed) { return }
  $wa = [System.Windows.SystemParameters]::WorkArea
  if ($win.Left + $win.ActualWidth -gt $wa.Right) { $win.Left = [math]::Max($wa.Left, $wa.Right - $win.ActualWidth) }
  if ($win.Top + $win.ActualHeight -gt $wa.Bottom) { $win.Top = [math]::Max($wa.Top, $wa.Bottom - $win.ActualHeight) }
})
$win.Add_Closing({ Save-Cfg })

$timer = New-Object System.Windows.Threading.DispatcherTimer
$timer.Interval = [TimeSpan]::FromMilliseconds(1000)
$timer.Add_Tick({ Update-UI })
$timer.Start()

[void]$win.ShowDialog()

# ---------- clean up ----------
$timer.Stop()
$sync.run = $false
Start-Sleep -Milliseconds 1200
try { $bg.EndInvoke($bgHandle) } catch {}
$bg.Dispose(); $rs.Close()
try { $mtx.ReleaseMutex() } catch {}
