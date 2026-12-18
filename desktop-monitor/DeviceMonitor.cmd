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
$cfg = @{ left = $null; top = $null; pin = $true; procs = $true; autostart = $true }
if (Test-Path $cfgPath) {
  try { $j = Get-Content $cfgPath -Raw | ConvertFrom-Json; foreach ($k in 'left','top','pin','procs','autostart') { if ($null -ne $j.$k) { $cfg[$k] = $j.$k } } } catch {}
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
  procs = @(); cpuName = ''; cores = 0; gpuName = ''; err = '' })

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

      if ($n % 3 -eq 0) {
        $cores = [math]::Max(1, $sync.cores)
        $sync.procs = @(Get-CimInstance Win32_PerfFormattedData_PerfProc_Process |
          Where-Object { $_.Name -ne '_Total' -and $_.Name -ne 'Idle' } |
          Group-Object { $_.Name -replace '#\d+$', '' } |
          ForEach-Object { [pscustomobject]@{ n = $_.Name
              c = [double](($_.Group | Measure-Object PercentProcessorTime -Sum).Sum) / $cores
              m = [double](($_.Group | Measure-Object WorkingSetPrivate -Sum).Sum) } } |
          Sort-Object c, m -Descending | Select-Object -First 5)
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
    <Style x:Key="Pct" TargetType="TextBlock"><Setter Property="Foreground" Value="#EEF3F5"/><Setter Property="FontWeight" Value="Bold"/><Setter Property="FontSize" Value="20"/><Setter Property="HorizontalAlignment" Value="Center"/><Setter Property="VerticalAlignment" Value="Center"/><Setter Property="FlowDirection" Value="LeftToRight"/></Style>
  </Window.Resources>
  <Border Margin="8" CornerRadius="16" Background="#11161B" BorderBrush="#2A343B" BorderThickness="1" Padding="14,10,14,12">
    <Border.Effect><DropShadowEffect BlurRadius="18" ShadowDepth="3" Opacity="0.45"/></Border.Effect>
    <StackPanel>
      <DockPanel x:Name="Head" Background="Transparent" Margin="0,0,0,8">
        <Button x:Name="BClose" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="إغلاق" FontFamily="Segoe MDL2 Assets" FontSize="11" Content="&#xE711;"/>
        <Button x:Name="BPin" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="فوق كل النوافذ" FontFamily="Segoe MDL2 Assets" FontSize="13" Content="&#xE718;"/>
        <Button x:Name="BProcs" DockPanel.Dock="Right" Style="{StaticResource Ico}" ToolTip="البرامج" FontFamily="Segoe MDL2 Assets" FontSize="13" Content="&#xE8FD;"/>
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
            <TextBlock x:Name="PCpu" Style="{StaticResource Pct}" Text="—"/>
          </Grid>
          <TextBlock Style="{StaticResource Lbl}" Text="المعالج" Margin="0,4,0,0"/>
          <TextBlock x:Name="DCpu" Style="{StaticResource Det}" Text=" "/>
        </StackPanel>
        <StackPanel>
          <Grid Width="84" Height="84" FlowDirection="LeftToRight">
            <Ellipse Stroke="#1AFFFFFF" StrokeThickness="8" Margin="4"/>
            <Path x:Name="ArcGpu" Stroke="#FF8A5B" StrokeThickness="8" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
            <TextBlock x:Name="PGpu" Style="{StaticResource Pct}" Text="—"/>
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

      <StackPanel x:Name="ProcBox" Margin="0,12,0,0">
        <Grid Margin="0,0,0,4">
          <Grid.ColumnDefinitions><ColumnDefinition Width="*"/><ColumnDefinition Width="52"/><ColumnDefinition Width="66"/></Grid.ColumnDefinitions>
          <TextBlock Text="الأكثر استهلاكاً" Foreground="#EEF3F5" FontWeight="Bold" FontSize="12.5"/>
          <TextBlock Grid.Column="1" Text="CPU" Foreground="#8B979F" FontSize="10.5" VerticalAlignment="Bottom" FlowDirection="LeftToRight"/>
          <TextBlock Grid.Column="2" Text="RAM" Foreground="#8B979F" FontSize="10.5" VerticalAlignment="Bottom" FlowDirection="LeftToRight"/>
        </Grid>
        <StackPanel x:Name="Procs"/>
      </StackPanel>

      <TextBlock x:Name="Foot" Foreground="#8B979F" FontSize="10.5" HorizontalAlignment="Center" Margin="0,10,0,0" TextTrimming="CharacterEllipsis" FlowDirection="LeftToRight"/>
      <TextBlock x:Name="Note" Foreground="#FF8A5B" FontSize="11" HorizontalAlignment="Center" TextWrapping="Wrap" TextAlignment="Center" Margin="0,6,0,0" Visibility="Collapsed"/>
    </StackPanel>
  </Border>
</Window>
'@

$win = [Windows.Markup.XamlReader]::Load((New-Object System.Xml.XmlNodeReader $xaml))
$ui = @{}
foreach ($n in 'Head','BClose','BPin','BProcs','Live','ArcCpu','ArcGpu','ArcRam','PCpu','PGpu','PRam','DCpu','DGpu','DRam',
               'Chart','LCpu','LGpu','LRam','ProcBox','Procs','Foot','Note') { $ui[$n] = $win.FindName($n) }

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

function Draw-Procs {
  $ui.Procs.Children.Clear()
  $list = @($sync.procs); if (-not $list.Count) { return }
  $mx = [math]::Max(1, ($list | Measure-Object c -Maximum).Maximum)
  foreach ($p in $list) {
    $g = New-Object System.Windows.Controls.Grid; $g.Margin = New-Object System.Windows.Thickness 0, 3, 0, 3
    foreach ($wd in @((New-Object System.Windows.GridLength 1, ([System.Windows.GridUnitType]::Star)), (New-Object System.Windows.GridLength 52), (New-Object System.Windows.GridLength 66))) {
      $cd = New-Object System.Windows.Controls.ColumnDefinition; $cd.Width = $wd; [void]$g.ColumnDefinitions.Add($cd) }
    $sp = New-Object System.Windows.Controls.StackPanel
    $t = New-Object System.Windows.Controls.TextBlock; $t.Text = ($p.n -replace '\.exe$', ''); $t.Foreground = Brush $col.Ink; $t.FontSize = 12; $t.TextTrimming = 'CharacterEllipsis'
    $bar = New-Object System.Windows.Shapes.Rectangle; $bar.Height = 3; $bar.RadiusX = 1.5; $bar.RadiusY = 1.5; $bar.Fill = Brush $col.Cpu; $bar.Opacity = 0.55; $bar.HorizontalAlignment = 'Left'
    $bar.Width = [math]::Max(4, 150 * $p.c / $mx); $bar.Margin = New-Object System.Windows.Thickness 0, 3, 0, 0
    [void]$sp.Children.Add($t); [void]$sp.Children.Add($bar)
    $c = New-Object System.Windows.Controls.TextBlock; $c.Text = [string]::Format($inv, $(if ($p.c -lt 10) { '{0:0.0}%' } else { '{0:0}%' }), $p.c); $c.Foreground = Brush $col.Cpu; $c.FontSize = 12; $c.FontWeight = 'SemiBold'; $c.FlowDirection = 'LeftToRight'
    $m = New-Object System.Windows.Controls.TextBlock; $m.Text = Mb $p.m; $m.Foreground = Brush $col.Mut; $m.FontSize = 12; $m.FlowDirection = 'LeftToRight'
    [System.Windows.Controls.Grid]::SetColumn($c, 1); [System.Windows.Controls.Grid]::SetColumn($m, 2)
    [void]$g.Children.Add($sp); [void]$g.Children.Add($c); [void]$g.Children.Add($m)
    [void]$ui.Procs.Children.Add($g)
  }
}

$script:lastTick = -1
$script:startAt = Get-Date
function Update-UI {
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
  if ($ui.ProcBox.Visibility -eq 'Visible' -and ($sync.tick % 3 -eq 1)) { Draw-Procs }
  $ui.Foot.Text = (@($sync.cpuName, $sync.gpuName) | Where-Object { $_ }) -join '  ·  '
  $win.Title = 'أداء الجهاز — CPU ' + $ui.PCpu.Text
}

# ---------- controls ----------
function Save-Cfg { try { @{ left = $win.Left; top = $win.Top; pin = $win.Topmost; procs = ($ui.ProcBox.Visibility -eq 'Visible'); autostart = [bool]$cfg.autostart } | ConvertTo-Json | Set-Content $cfgPath -Encoding UTF8 } catch {} }
function Set-PinLook { $ui.BPin.Foreground = Brush $(if ($win.Topmost) { $col.Cpu } else { $col.Mut }) }
function Set-ProcsLook { $ui.BProcs.Foreground = Brush $(if ($ui.ProcBox.Visibility -eq 'Visible') { $col.Cpu } else { $col.Mut }) }

$win.Topmost = [bool]$cfg.pin
$ui.ProcBox.Visibility = $(if ($cfg.procs) { 'Visible' } else { 'Collapsed' })
Set-PinLook; Set-ProcsLook

# right-click menu: start with Windows / close
$menu = New-Object System.Windows.Controls.ContextMenu; $menu.FlowDirection = 'RightToLeft'
$miAuto = New-Object System.Windows.Controls.MenuItem; $miAuto.Header = 'يشتغل مع تشغيل الجهاز'; $miAuto.IsCheckable = $true; $miAuto.IsChecked = [bool]$cfg.autostart
$miAuto.Add_Click({ $cfg.autostart = $miAuto.IsChecked; Set-Autostart $cfg.autostart; Save-Cfg })
$miClose = New-Object System.Windows.Controls.MenuItem; $miClose.Header = 'إغلاق'; $miClose.Add_Click({ $win.Close() })
[void]$menu.Items.Add($miAuto); [void]$menu.Items.Add((New-Object System.Windows.Controls.Separator)); [void]$menu.Items.Add($miClose)
$win.ContextMenu = $menu

$ui.Head.Add_MouseLeftButtonDown({ try { $win.DragMove() } catch {} })
$ui.BClose.Add_Click({ $win.Close() })
$ui.BPin.Add_Click({ $win.Topmost = -not $win.Topmost; Set-PinLook; Save-Cfg })
$ui.BProcs.Add_Click({ $ui.ProcBox.Visibility = $(if ($ui.ProcBox.Visibility -eq 'Visible') { 'Collapsed' } else { 'Visible' }); Set-ProcsLook; Draw-Procs; Save-Cfg })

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
