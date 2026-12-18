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
$cfg = @{ left = $null; top = $null; pin = $true; autostart = $true }
if (Test-Path $cfgPath) {
  try { $j = Get-Content $cfgPath -Raw | ConvertFrom-Json; foreach ($k in 'left','top','pin','autostart') { if ($null -ne $j.$k) { $cfg[$k] = $j.$k } } } catch {}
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
        Title="أداء الجهاز" Width="350" SizeToContent="Height" WindowStyle="None" AllowsTransparency="True"
        Background="Transparent" ResizeMode="NoResize" Topmost="True" ShowInTaskbar="True"
        FlowDirection="RightToLeft" FontFamily="Segoe UI" UseLayoutRounding="True">
  <Window.Resources>
    <Style x:Key="Ico" TargetType="Button">
      <Setter Property="Width" Value="28"/><Setter Property="Height" Value="28"/><Setter Property="Cursor" Value="Hand"/>
      <Setter Property="Foreground" Value="#8B979F"/><Setter Property="FontSize" Value="14"/><Setter Property="Margin" Value="2,0,0,0"/>
      <Setter Property="Template"><Setter.Value>
        <ControlTemplate TargetType="Button">
          <Border x:Name="b" Background="Transparent" CornerRadius="8"><ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/></Border>
          <ControlTemplate.Triggers><Trigger Property="IsMouseOver" Value="True"><Setter TargetName="b" Property="Background" Value="#1FFFFFFF"/></Trigger></ControlTemplate.Triggers>
        </ControlTemplate>
      </Setter.Value></Setter>
    </Style>
    <Style x:Key="Lbl" TargetType="TextBlock"><Setter Property="Foreground" Value="#EEF3F5"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FontSize" Value="12.5"/><Setter Property="HorizontalAlignment" Value="Center"/></Style>
    <Style x:Key="Det" TargetType="TextBlock"><Setter Property="Foreground" Value="#8B979F"/><Setter Property="FontSize" Value="10.5"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="TextTrimming" Value="CharacterEllipsis"/><Setter Property="FlowDirection" Value="LeftToRight"/></Style>
    <Style x:Key="Tmp" TargetType="TextBlock"><Setter Property="Foreground" Value="#8B979F"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FontSize" Value="11"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/><Setter Property="Margin" Value="0,1,0,0"/></Style>
    <Style x:Key="Act" TargetType="Button">
      <Setter Property="Cursor" Value="Hand"/><Setter Property="Height" Value="36"/>
      <Setter Property="Template"><Setter.Value>
        <ControlTemplate TargetType="Button">
          <Border x:Name="b" Background="#1F7AA7FF" BorderBrush="#557AA7FF" BorderThickness="1" CornerRadius="10"><ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/></Border>
          <ControlTemplate.Triggers><Trigger Property="IsMouseOver" Value="True"><Setter TargetName="b" Property="Background" Value="#337AA7FF"/></Trigger></ControlTemplate.Triggers>
        </ControlTemplate>
      </Setter.Value></Setter>
    </Style>
    <Style x:Key="Pct" TargetType="TextBlock"><Setter Property="Foreground" Value="#EEF3F5"/><Setter Property="FontWeight" Value="Bold"/><Setter Property="FontSize" Value="20"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="VerticalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/></Style>
  </Window.Resources>
  <Border Margin="8" CornerRadius="16" Background="#11161B" BorderBrush="#2A343B" BorderThickness="1" Padding="14,10,14,12">
    <Border.Effect><DropShadowEffect BlurRadius="18" ShadowDepth="3" Opacity="0.45"/></Border.Effect>
    <StackPanel>
      <DockPanel x:Name="Head" Background="Transparent" Margin="0,0,0,8">
        <Button x:Name="BClose" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="إغلاق" FontFamily="Segoe MDL2 Assets" FontSize="11" Content="&#xE711;"/>
        <Button x:Name="BPin" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="فوق كل النوافذ" FontFamily="Segoe MDL2 Assets" FontSize="13" Content="&#xE718;"/>
        <StackPanel Orientation="Horizontal" VerticalAlignment="Center">
          <TextBlock Text="أداء الجهاز" Foreground="#EEF3F5" FontWeight="Bold" FontSize="14"/>
          <Ellipse x:Name="Live" Width="7" Height="7" Fill="#8B979F" Margin="7,2,0,0"/>
        </StackPanel>
      </DockPanel>

      <UniformGrid Columns="3">
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="#1AFFFFFF" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcCpu" Stroke="#3FC6CC" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <StackPanel VerticalAlignment="Center"><TextBlock x:Name="PCpu" Style="{StaticResource Pct}" Text="—"/><TextBlock x:Name="TCpu" Style="{StaticResource Tmp}" Text=""/></StackPanel>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="المعالج" Margin="0,4,0,0"/>
          <TextBlock x:Name="DCpu" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="#1AFFFFFF" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcGpu" Stroke="#FF8A5B" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <StackPanel VerticalAlignment="Center"><TextBlock x:Name="PGpu" Style="{StaticResource Pct}" Text="—"/><TextBlock x:Name="TGpu" Style="{StaticResource Tmp}" Text=""/></StackPanel>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="كرت الشاشة" Margin="0,4,0,0"/>
          <TextBlock x:Name="DGpu" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="#1AFFFFFF" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcRam" Stroke="#7AA7FF" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <TextBlock x:Name="PRam" Style="{StaticResource Pct}" Text="—"/>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="الذاكرة" Margin="0,4,0,0"/>
          <TextBlock x:Name="DRam" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
      </UniformGrid>

      <Border Background="#171E24" BorderBrush="#232C33" BorderThickness="1" CornerRadius="12" Padding="8,8,8,4" Margin="0,12,0,0">
        <StackPanel>
          <Canvas x:Name="Chart" Height="56" FlowDirection="LeftToRight" ClipToBounds="True">
            <Polyline x:Name="LRam" Stroke="#7AA7FF" StrokeThickness="1.7" StrokeLineJoin="Round"/>
            <Polyline x:Name="LGpu" Stroke="#FF8A5B" StrokeThickness="1.7" StrokeLineJoin="Round"/>
            <Polyline x:Name="LCpu" Stroke="#3FC6CC" StrokeThickness="1.7" StrokeLineJoin="Round"/>
          </Canvas>
          <DockPanel Margin="0,2,0,0" FlowDirection="LeftToRight">
            <TextBlock Text="قبل دقيقة" Foreground="#8B979F" FontSize="10" DockPanel.Dock="Left"/>
            <TextBlock Text="الآن" Foreground="#8B979F" FontSize="10" HorizontalAlignment="Right"/>
          </DockPanel>
        </StackPanel>
      </Border>

      <Button x:Name="BClean" Style="{StaticResource Act}" Margin="0,10,0,0" ToolTip="يطلب من البرامج تفرّغ الذاكرة اللي ما تستخدمها">
        <TextBlock x:Name="CleanTxt" Text="تنظيف الرام" Foreground="#CFE0FF" FontWeight="SemiBold" FontSize="13"/>
      </Button>
      <TextBlock x:Name="Foot" Foreground="#8B979F" FontSize="10.5" HorizontalAlignment="Center" Margin="0,10,0,0" TextTrimming="CharacterEllipsis" FlowDirection="LeftToRight"/>
      <TextBlock x:Name="Note" Foreground="#FF8A5B" FontSize="11" HorizontalAlignment="Center" TextWrapping="Wrap" TextAlignment="Center" Margin="0,6,0,0" Visibility="Collapsed"/>
    </StackPanel>
  </Border>
</Window>
'@

$win = [Windows.Markup.XamlReader]::Load((New-Object System.Xml.XmlNodeReader $xaml))
$ui = @{}
foreach ($n in 'Head','BClose','BPin','Live','TCpu','TGpu','BClean','CleanTxt','ArcCpu','ArcGpu','ArcRam','PCpu','PGpu','PRam','DCpu','DGpu','DRam',
               'Chart','LCpu','LGpu','LRam','Foot','Note') { $ui[$n] = $win.FindName($n) }

$inv = [Globalization.CultureInfo]::InvariantCulture
$bc = New-Object System.Windows.Media.BrushConverter
$col = @{ Cpu = '#3FC6CC'; Gpu = '#FF8A5B'; Ram = '#7AA7FF'; Hot = '#FF5D5D'; Mut = '#8B979F'; Ink = '#EEF3F5' }
function Brush($hex) { $bc.ConvertFromString($hex) }
$hist = @{ Cpu = New-Object System.Collections.Generic.List[double]; Gpu = New-Object System.Collections.Generic.List[double]; Ram = New-Object System.Collections.Generic.List[double] }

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

function Set-Gauge($k, $v, $detail) {
  if ($null -ne $detail) { $ui["D$k"].Text = $detail }
  if ($null -eq $v) { $ui["P$k"].Text = 'غير متاح'; $ui["P$k"].FontSize = 12; $ui["P$k"].Foreground = Brush $col.Mut; $ui["Arc$k"].Data = $null; return }
  $v = [math]::Max(0, [math]::Min(100, [double]$v))
  $ui["P$k"].Text = [string]::Format($inv, '{0:0}%', $v); $ui["P$k"].FontSize = 20; $ui["P$k"].Foreground = Brush $col.Ink
  $ui["Arc$k"].Data = Arc $v
  $ui["Arc$k"].Stroke = Brush $(if ($v -ge 90) { $col.Hot } else { $col[$k] })
  $h = $hist[$k]; $h.Add($v); if ($h.Count -gt 60) { $h.RemoveAt(0) }
}

function Draw-Chart {
  $w = $ui.Chart.ActualWidth; if ($w -le 0) { $w = 290 }
  $hgt = 56.0
  foreach ($k in 'Cpu','Gpu','Ram') {
    $h = $hist[$k]; $pts = New-Object System.Windows.Media.PointCollection
    $off = 60 - $h.Count
    for ($i = 0; $i -lt $h.Count; $i++) { $pts.Add((New-Object System.Windows.Point ((($off + $i) * $w / 59), ($hgt - 1 - $h[$i] * ($hgt - 2) / 100)))) }
    $ui["L$k"].Points = $pts
  }
}

$script:lastTick = -1
$script:startAt = Get-Date
function Set-Temp($k, $t) {
  $tb = $ui["T$k"]
  if ($null -eq $t) { $tb.Text = ''; return }
  $tb.Text = [string]::Format($inv, '{0:0}°C', $t)
  $tb.Foreground = Brush $(if ($t -ge 85) { $col.Hot } elseif ($t -ge 70) { '#FFC24B' } else { '#4ADE80' })
}
function Update-UI {
  if ($script:cleaning -and $sync.clean) {
    $r = $sync.clean; $script:cleaning = $false
    $ui.CleanTxt.Text = $(if ($r.err) { 'ما قدرت أنظّف' } elseif ($r.freed -ge 50MB) { 'تم ✓  تحرر ' + (Mb $r.freed) } else { 'تم ✓  الذاكرة نظيفة أصلاً' })
    $script:cleanReset = (Get-Date).AddSeconds(5)
    try { $script:cps.Dispose(); $script:crs.Close() } catch {}
  }
  if ($script:cleanReset -and (Get-Date) -gt $script:cleanReset) { $ui.CleanTxt.Text = 'تنظيف الرام'; $script:cleanReset = $null }
  if ($sync.tick -eq $script:lastTick) {
    if ($script:lastTick -le 0 -and ((Get-Date) - $script:startAt).TotalSeconds -gt 15) {
      $ui.Note.Text = 'ما وصلت أرقام من ويندوز' + $(if ($sync.err) { ': ' + $sync.err } else { '' }); $ui.Note.Visibility = 'Visible'
    }
    return
  }
  $script:lastTick = $sync.tick
  $ui.Note.Visibility = 'Collapsed'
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
function Save-Cfg { try { @{ left = $win.Left; top = $win.Top; pin = $win.Topmost; autostart = [bool]$cfg.autostart } | ConvertTo-Json | Set-Content $cfgPath -Encoding UTF8 } catch {} }
function Set-PinLook { $ui.BPin.Foreground = Brush $(if ($win.Topmost) { $col.Cpu } else { $col.Mut }) }

$win.Topmost = [bool]$cfg.pin
Set-PinLook

# right-click menu: start with Windows / close
$menu = New-Object System.Windows.Controls.ContextMenu; $menu.FlowDirection = 'RightToLeft'
$miAuto = New-Object System.Windows.Controls.MenuItem; $miAuto.Header = 'يشتغل مع تشغيل الجهاز'; $miAuto.IsCheckable = $true; $miAuto.IsChecked = [bool]$cfg.autostart
$miAuto.Add_Click({ $cfg.autostart = $miAuto.IsChecked; Set-Autostart $cfg.autostart; Save-Cfg })
$miDiag = New-Object System.Windows.Controls.MenuItem; $miDiag.Header = 'نسخ تشخيص الحرارة'
$miDiag.Add_Click({
  $os = Get-CimInstance Win32_OperatingSystem
  $txt = "DeviceMonitor diag`r`nWindows: $($os.Caption) $($os.Version)`r`nGPU: $($sync.gpuName)`r`nCPU: $($sync.cpuName)`r`nct=$($sync.ct) gt=$($sync.gt) src=$($sync.tsrc)`r`nsmi=$($sync.smi)`r`nkmtErr=$($sync.kmtErr)`r`nkmt: $($sync.gdiag)"
  try { [System.Windows.Clipboard]::SetText($txt); $ui.Note.Text = 'نسخت التشخيص، الصقه في المحادثة'; $ui.Note.Visibility = 'Visible' } catch {}
})
$miClose = New-Object System.Windows.Controls.MenuItem; $miClose.Header = 'إغلاق'; $miClose.Add_Click({ $win.Close() })
[void]$menu.Items.Add($miAuto); [void]$menu.Items.Add($miDiag); [void]$menu.Items.Add((New-Object System.Windows.Controls.Separator)); [void]$menu.Items.Add($miClose)
$win.ContextMenu = $menu

$ui.Head.Add_MouseLeftButtonDown({ try { $win.DragMove() } catch {} })
$ui.BClose.Add_Click({ $win.Close() })
$ui.BPin.Add_Click({ $win.Topmost = -not $win.Topmost; Set-PinLook; Save-Cfg })
$ui.BClean.Add_Click({
  if ($script:cleaning) { return }
  $script:cleaning = $true; $script:cleanReset = $null; $sync.clean = $null
  $ui.CleanTxt.Text = 'جارٍ التنظيف…'
  $script:crs = [runspacefactory]::CreateRunspace(); $script:crs.Open()
  $script:cps = [powershell]::Create(); $script:cps.Runspace = $script:crs
  [void]$script:cps.AddScript($cleanJob).AddArgument($sync); [void]$script:cps.BeginInvoke()
})

$win.Add_Loaded({
  $wa = [System.Windows.SystemParameters]::WorkArea
  if ($null -ne $cfg.left -and $cfg.left -ge $wa.Left -and $cfg.left -lt $wa.Right - 60 -and $cfg.top -ge $wa.Top -and $cfg.top -lt $wa.Bottom - 60) {
    $win.Left = $cfg.left; $win.Top = $cfg.top
  } else {
    $win.Left = $wa.Right - $win.ActualWidth - 8; $win.Top = $wa.Bottom - $win.ActualHeight - 8
  }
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
