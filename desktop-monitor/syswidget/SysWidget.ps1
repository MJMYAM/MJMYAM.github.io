# SysWidget.ps1 - ودجت صغير لمراقبة الرام والمعالج وكرت الشاشة مع زر تنظيف الرامات
# التشغيل: powershell -NoProfile -ExecutionPolicy Bypass -STA -File SysWidget.ps1
# خيارات:  -CreateShortcuts  ينشئ اختصارين (عادي + مسؤول) بجانب السكربت
#          -InstallStartup   تشغيل تلقائي مع ويندوز (مهمة مجدولة كمسؤول إذا شُغّل كمسؤول، وإلا اختصار في Startup)
#          -RemoveStartup    إلغاء التشغيل التلقائي
#          -Diag             يكتب آخر القراءات في %APPDATA%\SysWidget\diag.txt
param([switch]$CreateShortcuts, [switch]$InstallStartup, [switch]$RemoveStartup, [switch]$Diag)

$ErrorActionPreference = 'Stop'
$ScriptPath = $PSCommandPath
$ScriptDir  = Split-Path -Parent $ScriptPath
$DataDir    = Join-Path $env:APPDATA 'SysWidget'
$SettingsFile = Join-Path $DataDir 'settings.json'
$TaskName   = 'SysWidget'
New-Item -ItemType Directory -Force -Path $DataDir | Out-Null

$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
$psExe   = Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\powershell.exe'
$conhost = Join-Path $env:WINDIR 'System32\conhost.exe'
$launchArgs = "--headless `"$psExe`" -NoProfile -ExecutionPolicy Bypass -STA -File `"$ScriptPath`""

function New-Lnk([string]$path, [bool]$asAdmin) {
    $sh = New-Object -ComObject WScript.Shell
    $l = $sh.CreateShortcut($path)
    $l.TargetPath = $conhost
    $l.Arguments = $launchArgs
    $l.WorkingDirectory = $ScriptDir
    $l.IconLocation = "$env:WINDIR\System32\imageres.dll,143"
    $l.WindowStyle = 7
    $l.Description = 'SysWidget'
    $l.Save()
    if ($asAdmin) {   # علامة "تشغيل كمسؤول" داخل ملف الاختصار
        $b = [IO.File]::ReadAllBytes($path); $b[0x15] = $b[0x15] -bor 0x20; [IO.File]::WriteAllBytes($path, $b)
    }
}

if ($CreateShortcuts) {
    New-Lnk (Join-Path $ScriptDir 'SysWidget.lnk') $false
    New-Lnk (Join-Path $ScriptDir 'SysWidget (Admin).lnk') $true
    'تم إنشاء الاختصارات.'; return
}
if ($RemoveStartup) {
    Remove-Item (Join-Path ([Environment]::GetFolderPath('Startup')) 'SysWidget.lnk') -ErrorAction SilentlyContinue
    if ($isAdmin) { Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue }
    'تم إلغاء التشغيل التلقائي.'; return
}
if ($InstallStartup) {
    if ($isAdmin) {
        $a = New-ScheduledTaskAction -Execute $conhost -Argument $launchArgs -WorkingDirectory $ScriptDir
        $t = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
        $p = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Highest
        $s = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit ([TimeSpan]::Zero)
        Register-ScheduledTask -TaskName $TaskName -Action $a -Trigger $t -Principal $p -Settings $s -Force | Out-Null
        'تم: الودجت يشتغل كمسؤول عند تسجيل الدخول (مهمة مجدولة).'
    } else {
        New-Lnk (Join-Path ([Environment]::GetFolderPath('Startup')) 'SysWidget.lnk') $false
        'تم: الودجت يشتغل مع ويندوز (بدون صلاحيات مسؤول).'
    }
    return
}

# ---------- نسخة واحدة فقط ----------
$createdNew = $false
try { $script:mutex = New-Object System.Threading.Mutex($true, 'Local\SysWidget_SingleInstance', [ref]$createdNew) }
catch { return }   # نسخة كمسؤول شغالة أصلاً
if (-not $createdNew) { return }

Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase

Add-Type -TypeDefinition @'
using System;
using System.Diagnostics;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Threading.Tasks;

public static class SysW {
    [DllImport("kernel32.dll")] static extern bool GetSystemTimes(out long idle, out long kernel, out long user);
    [StructLayout(LayoutKind.Sequential)]
    public class MEMSTAT { public uint dwLength = 64; public uint dwMemoryLoad; public ulong total, avail, tpf, apf, tv, av, aev; }
    [DllImport("kernel32.dll")] static extern bool GlobalMemoryStatusEx([In, Out] MEMSTAT m);
    [DllImport("psapi.dll")] static extern bool EmptyWorkingSet(IntPtr h);
    [DllImport("kernel32.dll")] static extern IntPtr OpenProcess(uint access, bool inherit, int pid);
    [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
    [DllImport("kernel32.dll")] static extern IntPtr GetCurrentProcess();
    [DllImport("ntdll.dll")] static extern int NtSetSystemInformation(int cls, ref int info, int len);
    [DllImport("advapi32.dll", SetLastError = true)] static extern bool OpenProcessToken(IntPtr h, uint acc, out IntPtr tok);
    [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)] static extern bool LookupPrivilegeValue(string sys, string name, out long luid);
    [StructLayout(LayoutKind.Sequential, Pack = 4)] struct TOKPRIV { public int Count; public long Luid; public int Attr; }
    [DllImport("advapi32.dll", SetLastError = true)] static extern bool AdjustTokenPrivileges(IntPtr t, bool disableAll, ref TOKPRIV n, int len, IntPtr prev, IntPtr ret);
    [DllImport("kernel32.dll")] public static extern IntPtr GetConsoleWindow();
    [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);

    static long pIdle, pKern, pUser;
    public static double Cpu() {
        long i, k, u;
        if (!GetSystemTimes(out i, out k, out u)) return double.NaN;
        long di = i - pIdle, tot = (k - pKern) + (u - pUser);
        pIdle = i; pKern = k; pUser = u;
        if (tot <= 0) return 0;
        return Math.Max(0, Math.Min(100, (tot - di) * 100.0 / tot));
    }
    public static ulong[] Mem() {
        MEMSTAT m = new MEMSTAT();
        GlobalMemoryStatusEx(m);
        return new ulong[] { m.total, m.avail };
    }

    static bool EnablePriv(string name) {
        IntPtr t;
        if (!OpenProcessToken(GetCurrentProcess(), 0x28, out t)) return false;
        try {
            long l;
            if (!LookupPrivilegeValue(null, name, out l)) return false;
            TOKPRIV tp = new TOKPRIV(); tp.Count = 1; tp.Luid = l; tp.Attr = 2;
            return AdjustTokenPrivileges(t, false, ref tp, 0, IntPtr.Zero, IntPtr.Zero) && Marshal.GetLastWin32Error() == 0;
        } finally { CloseHandle(t); }
    }

    // يقلّص ذاكرة العمل لكل عملية نقدر نفتحها. ما يقفل أي برنامج.
    public static int TrimAll() {
        int n = 0;
        foreach (Process p in Process.GetProcesses()) {
            try {
                if (p.Id <= 4) continue;
                IntPtr h = OpenProcess(0x0100 | 0x1000, false, p.Id); // SET_QUOTA | QUERY_LIMITED_INFORMATION
                if (h != IntPtr.Zero) { if (EmptyWorkingSet(h)) n++; CloseHandle(h); }
            } catch { } finally { p.Dispose(); }
        }
        return n;
    }

    // يحتاج مسؤول: تقليص شامل + كتابة القائمة المعدّلة + تفريغ قائمة الاستعداد (standby)
    public static int PurgeLists() {
        if (!EnablePriv("SeProfileSingleProcessPrivilege")) return -1;
        int ok = 0, c;
        c = 2; if (NtSetSystemInformation(80, ref c, 4) == 0) ok |= 1;  // MemoryEmptyWorkingSets
        c = 3; if (NtSetSystemInformation(80, ref c, 4) == 0) ok |= 2;  // MemoryFlushModifiedList
        c = 4; if (NtSetSystemInformation(80, ref c, 4) == 0) ok |= 4;  // MemoryPurgeStandbyList
        return ok;
    }

    public static Task<int[]> CleanAsync(bool admin) {
        return Task.Run(() => {
            int n = TrimAll();
            int p = admin ? PurgeLists() : -2;
            return new int[] { n, p };
        });
    }

    // ---- كرت الشاشة: عملية nvidia-smi وحدة تشتغل بالخلفية وتطبع كل ثانيتين ----
    static Process gpuProc;
    static volatile string gpuLine;
    static DateTime gpuStamp = DateTime.MinValue, gpuTry = DateTime.MinValue;
    static void GpuStart() {
        if ((DateTime.UtcNow - gpuTry).TotalSeconds < 30) return;
        gpuTry = DateTime.UtcNow;
        try {
            ProcessStartInfo psi = new ProcessStartInfo("nvidia-smi.exe",
                "--query-gpu=temperature.gpu,utilization.gpu --format=csv,noheader,nounits -lms 2000");
            psi.UseShellExecute = false; psi.RedirectStandardOutput = true; psi.CreateNoWindow = true;
            Process p = new Process(); p.StartInfo = psi;
            p.OutputDataReceived += (s, e) => { if (!string.IsNullOrEmpty(e.Data)) { gpuLine = e.Data; gpuStamp = DateTime.UtcNow; } };
            p.Start(); p.BeginOutputReadLine();
            try { p.PriorityClass = ProcessPriorityClass.BelowNormal; } catch { }
            gpuProc = p;
        } catch { gpuProc = null; }
    }
    public static double[] Gpu() {
        if (gpuProc == null || gpuProc.HasExited) GpuStart();
        string l = gpuLine;
        if (l == null || (DateTime.UtcNow - gpuStamp).TotalSeconds > 10) return null;
        string[] parts = l.Split(',');
        if (parts.Length < 2) return null;
        double t, u;
        if (!double.TryParse(parts[0].Trim(), NumberStyles.Float, CultureInfo.InvariantCulture, out t)) t = double.NaN;
        if (!double.TryParse(parts[1].Trim(), NumberStyles.Float, CultureInfo.InvariantCulture, out u)) u = double.NaN;
        return new double[] { t, u };
    }
    public static void GpuStop() { try { if (gpuProc != null && !gpuProc.HasExited) gpuProc.Kill(); } catch { } }
}
'@

[void][SysW]::ShowWindow([SysW]::GetConsoleWindow(), 0)

# ---------- hide while a game / fullscreen app is in front ----------
Add-Type -TypeDefinition @"
using System; using System.Text; using System.Diagnostics; using System.Runtime.InteropServices;
public static class FSD {
    [DllImport("shell32.dll")] static extern int SHQueryUserNotificationState(out int s);
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern IntPtr GetShellWindow();
    [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr h);
    [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
    [StructLayout(LayoutKind.Sequential)] struct RECT { public int l, t, r, b; }
    [StructLayout(LayoutKind.Sequential)] struct MONITORINFO { public int cb; public RECT mon, work; public uint flags; }
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
    [DllImport("user32.dll")] static extern IntPtr MonitorFromWindow(IntPtr h, uint f);
    [DllImport("user32.dll")] static extern bool GetMonitorInfo(IntPtr m, ref MONITORINFO mi);
    static readonly uint me = (uint)Process.GetCurrentProcess().Id;
    public static bool Check() {
        int s;
        if (SHQueryUserNotificationState(out s) == 0 && s == 3) return true;   // D3D exclusive fullscreen
        IntPtr h = GetForegroundWindow();
        if (h == IntPtr.Zero || h == GetShellWindow()) return false;
        uint pid; GetWindowThreadProcessId(h, out pid); if (pid == me) return false;
        StringBuilder sb = new StringBuilder(64); GetClassName(h, sb, 64); string c = sb.ToString();
        if (c == "Progman" || c == "WorkerW" || c == "Shell_TrayWnd" || c == "Shell_SecondaryTrayWnd") return false;
        if (IsZoomed(h) && (GetWindowLong(h, -16) & 0x00C00000) == 0x00C00000) return false;   // normal maximized window
        RECT r; if (!GetWindowRect(h, out r)) return false;
        MONITORINFO mi = new MONITORINFO(); mi.cb = Marshal.SizeOf(typeof(MONITORINFO));
        if (!GetMonitorInfo(MonitorFromWindow(h, 2), ref mi)) return false;
        return r.l <= mi.mon.l && r.t <= mi.mon.t && r.r >= mi.mon.r && r.b >= mi.mon.b;
    }
}
"@
$script:gameHidden = $false
# ---------- وضع سطح المكتب: خلف كل البرامج + يظهر مع Win+D + بكل الشاشات الافتراضية ----------
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class SWDesk {
    public static bool On;
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindow(string c, string n);
    [DllImport("user32.dll", EntryPoint = "SetWindowLongPtrW")] static extern IntPtr SetWLP(IntPtr h, int i, IntPtr v);
    [DllImport("user32.dll", EntryPoint = "SetWindowLongW")] static extern int SetWL(IntPtr h, int i, int v);
    [DllImport("user32.dll", EntryPoint = "GetWindowLongPtrW")] static extern IntPtr GetWLP(IntPtr h, int i);
    [DllImport("user32.dll", EntryPoint = "GetWindowLongW")] static extern int GetWL(IntPtr h, int i);
    [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint f);
    static void Set(IntPtr h, int i, IntPtr v) { if (IntPtr.Size == 8) SetWLP(h, i, v); else SetWL(h, i, v.ToInt32()); }
    static long Get(IntPtr h, int i) { return IntPtr.Size == 8 ? GetWLP(h, i).ToInt64() : GetWL(h, i); }
    // tool window = shown on every virtual desktop; owner = the desktop (Progman) = stays visible on Win+D
    public static void Apply(IntPtr h, bool on) {
        On = on;
        if (on) {
            Set(h, -20, new IntPtr((Get(h, -20) | 0x80L) & ~0x40000L));
            Set(h, -8, FindWindow("Progman", null));
        }
        SetWindowPos(h, on ? new IntPtr(1) : new IntPtr(-1), 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0010 | 0x0020);
    }
    [StructLayout(LayoutKind.Sequential)] struct WINDOWPOS { public IntPtr hwnd; public IntPtr after; public int x, y, cx, cy; public uint flags; }
    // when Windows tries to raise the widget (click, drag), keep it at the bottom
    public static IntPtr Hook(IntPtr hwnd, int msg, IntPtr w, IntPtr l, ref bool handled) {
        if (On && msg == 0x46 && l != IntPtr.Zero) {
            WINDOWPOS p = (WINDOWPOS)Marshal.PtrToStructure(l, typeof(WINDOWPOS));
            if ((p.flags & 0x4) == 0) { p.after = new IntPtr(1); Marshal.StructureToPtr(p, l, false); }
        }
        return IntPtr.Zero;
    }
}
'@
$script:desk = $true
$script:hwnd = [IntPtr]::Zero
function Set-Desk([bool]$on) {
    $script:desk = $on
    $win.Topmost = -not $on
    $ui.MiDesk.IsChecked = $on
    if ($script:hwnd -ne [IntPtr]::Zero) { try { [SWDesk]::Apply($script:hwnd, $on) } catch {} }
}

function Update-GameHide {
    $fs = $false; try { $fs = [FSD]::Check() } catch {}
    if ($fs -and -not $script:gameHidden) { $script:gameHidden = $true; $win.Hide() }
    elseif (-not $fs -and $script:gameHidden) { $script:gameHidden = $false; $win.Show(); if (-not $script:desk) { $win.Topmost = $true } }
}

# ---------- حرارة المعالج (عبر BIOS حق HP، تحتاج مسؤول) ----------
$script:hpOk = $false; $script:hpFails = 0
if ($isAdmin) {
    try {
        $script:hpInst = Get-CimInstance -Namespace root/wmi -ClassName hpqBIntM
        $hpCls = Get-CimClass -Namespace root/wmi -ClassName hpqBDataIn
        $script:hpIn = New-CimInstance -CimClass $hpCls -ClientOnly -Property @{
            Sign = [byte[]](0x53,0x45,0x43,0x55); Command = [uint32]0x20008; CommandType = [uint32]0x23; Size = [uint32]4; hpqBData = [byte[]](1,0,0,0) }
        $script:hpOk = $true
    } catch { $script:hpOk = $false }
}
function Get-CpuTemp {
    if (-not $script:hpOk) { return $null }
    try {
        $o = (Invoke-CimMethod -InputObject $script:hpInst -MethodName hpqBIOSInt128 -Arguments @{ InData = $script:hpIn }).OutData
        $d = $o.Data; if (-not $d) { $d = $o.hpqBData }
        if ($o.rwReturnCode -ne 0 -or -not $d) { throw 'bad' }
        $t = [int]$d[0]
        if ($t -le 0 -or $t -gt 115) { throw 'range' }
        $script:hpFails = 0
        return $t
    } catch {
        $script:hpFails++; if ($script:hpFails -ge 5) { $script:hpOk = $false }
        return $null
    }
}

# ---------- الواجهة ----------
[xml]$xaml = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="SysWidget" WindowStyle="None" AllowsTransparency="True" Background="Transparent"
        Topmost="True" ShowInTaskbar="False" ResizeMode="NoResize" SizeToContent="WidthAndHeight"
        ShowActivated="False" FlowDirection="RightToLeft" FontFamily="Segoe UI" UseLayoutRounding="True">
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
    <Style x:Key="Lbl" TargetType="TextBlock"><Setter Property="Foreground" Value="#B8C0CC"/><Setter Property="FontSize" Value="12"/></Style>
    <Style x:Key="Val" TargetType="TextBlock"><Setter Property="Foreground" Value="#FFFFFF"/><Setter Property="FontSize" Value="12"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="FlowDirection" Value="LeftToRight"/><Setter Property="HorizontalAlignment" Value="Right"/></Style>
    <Style x:Key="Track" TargetType="Border"><Setter Property="Background" Value="#2A303A"/><Setter Property="CornerRadius" Value="2"/><Setter Property="Height" Value="4"/><Setter Property="Margin" Value="0,2,0,6"/></Style>
    <Style x:Key="Fill" TargetType="Border"><Setter Property="Background" Value="#3DDC84"/><Setter Property="CornerRadius" Value="2"/><Setter Property="HorizontalAlignment" Value="Left"/><Setter Property="Width" Value="0"/></Style>
    <Style x:Key="Flat" TargetType="Button">
      <Setter Property="Foreground" Value="White"/><Setter Property="Cursor" Value="Hand"/>
      <Setter Property="Template"><Setter.Value>
        <ControlTemplate TargetType="Button">
          <Border x:Name="b" Background="{TemplateBinding Background}" CornerRadius="6" Padding="{TemplateBinding Padding}">
            <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
          </Border>
          <ControlTemplate.Triggers>
            <Trigger Property="IsMouseOver" Value="True"><Setter TargetName="b" Property="Opacity" Value="0.85"/></Trigger>
            <Trigger Property="IsEnabled" Value="False"><Setter TargetName="b" Property="Opacity" Value="0.5"/></Trigger>
          </ControlTemplate.Triggers>
        </ControlTemplate>
      </Setter.Value></Setter>
    </Style>
  </Window.Resources>
  <Border x:Name="Root" CornerRadius="10" Background="#EE161A21" BorderBrush="Transparent" BorderThickness="0" Padding="12,6,12,10" Width="240">
    <Border.ContextMenu>
      <ContextMenu x:Name="Ctx">
        <MenuItem x:Name="MiAdmin"/>
        <MenuItem x:Name="MiTheme"/>
        <MenuItem x:Name="MiSize"/>
        <MenuItem x:Name="MiDesk" IsCheckable="True"/>
        <MenuItem x:Name="MiExit"/>
      </ContextMenu>
    </Border.ContextMenu>
    <StackPanel>
      <Border x:Name="BandTop" Height="10" CornerRadius="2" Margin="0,4,0,4" Visibility="Collapsed" Background="{StaticResource SaduBrush}"/>
      <DockPanel Margin="0,0,0,4">
        <Button x:Name="BtnClose" DockPanel.Dock="Right" Style="{StaticResource Flat}" Background="Transparent" Padding="6,0" Content="✕" FontSize="11" Foreground="#8A93A0"/>
        <TextBlock x:Name="TTitle" Foreground="#7FB2FF" FontSize="12" FontWeight="Bold" VerticalAlignment="Center"/>
      </DockPanel>

      <Grid><TextBlock x:Name="LRam" Style="{StaticResource Lbl}"/><TextBlock x:Name="VRam" Style="{StaticResource Val}" Text="…"/></Grid>
      <Border x:Name="TRam" Style="{StaticResource Track}"><Border x:Name="FRam" Style="{StaticResource Fill}"/></Border>

      <Grid><TextBlock x:Name="LCpu" Style="{StaticResource Lbl}"/><TextBlock x:Name="VCpu" Style="{StaticResource Val}" Text="…"/></Grid>
      <Border Style="{StaticResource Track}"><Border x:Name="FCpu" Style="{StaticResource Fill}"/></Border>

      <Grid><TextBlock x:Name="LGpu" Style="{StaticResource Lbl}"/><TextBlock x:Name="VGpu" Style="{StaticResource Val}" Text="…"/></Grid>
      <Border Style="{StaticResource Track}"><Border x:Name="FGpu" Style="{StaticResource Fill}"/></Border>

      <Grid><TextBlock x:Name="LCpuT" Style="{StaticResource Lbl}"/><TextBlock x:Name="VCpuT" Style="{StaticResource Val}" Text="…"/></Grid>
      <Border Style="{StaticResource Track}"><Border x:Name="FCpuT" Style="{StaticResource Fill}"/></Border>

      <Grid><TextBlock x:Name="LGpuT" Style="{StaticResource Lbl}"/><TextBlock x:Name="VGpuT" Style="{StaticResource Val}" Text="…"/></Grid>
      <Border Style="{StaticResource Track}"><Border x:Name="FGpuT" Style="{StaticResource Fill}"/></Border>

      <Button x:Name="BtnClean" Style="{StaticResource Flat}" Background="#2D6CDF" Padding="0,7" Margin="0,4,0,0" FontSize="13" FontWeight="SemiBold"/>
      <TextBlock x:Name="Status" Foreground="#8A93A0" FontSize="10.5" Margin="0,6,0,0" TextWrapping="Wrap" TextAlignment="Center"/>
      <UniformGrid Columns="2" Margin="0,6,0,0">
        <Button x:Name="BtnSettings" Style="{StaticResource Flat}" Background="#2A303A" Foreground="#B8C0CC" Padding="6,4" Margin="0,0,3,0" FontSize="11"/>
        <Button x:Name="BtnLang" Style="{StaticResource Flat}" Background="#2A303A" Foreground="#B8C0CC" Padding="6,4" Margin="3,0,0,0" FontSize="11"/>
      </UniformGrid>
      <Border x:Name="BandBot" Height="10" CornerRadius="2" Margin="0,8,0,0" Visibility="Collapsed" Background="{StaticResource SaduBrush}" RenderTransformOrigin="0.5,0.5">
        <Border.RenderTransform><ScaleTransform ScaleY="-1"/></Border.RenderTransform>
      </Border>
    </StackPanel>
  </Border>
</Window>
'@
$win = [Windows.Markup.XamlReader]::Load((New-Object System.Xml.XmlNodeReader $xaml))
$ui = @{}
foreach ($n in 'Root','Ctx','MiAdmin','MiDesk','MiTheme','BandTop','BandBot','MiExit','BtnClose','TTitle','LRam','LCpu','LGpu','LCpuT','LGpuT','VRam','FRam','VCpu','FCpu','VGpu','FGpu','VCpuT','FCpuT','VGpuT','FGpuT','BtnClean','Status','BtnLang','BtnSettings') { $ui[$n] = $win.FindName($n) }

# ---------- size (menu + Ctrl + mouse wheel) ----------
$ui['MiSize'] = $win.FindName('MiSize')
$script:scale = 0.85
$SizeSteps = @(0.7, 0.8, 0.85, 0.9, 1.0, 1.15, 1.3)
function Apply-Scale {
    $script:scale = [Math]::Max(0.6, [Math]::Min(1.6, $script:scale))
    $ui.Root.LayoutTransform = New-Object Windows.Media.ScaleTransform($script:scale, $script:scale)
    foreach ($mi in $ui.MiSize.Items) { $mi.IsChecked = ([Math]::Abs([double]$mi.Tag - $script:scale) -lt 0.001) }
}
foreach ($sz in $SizeSteps) {
    $mi = New-Object Windows.Controls.MenuItem
    $mi.Header = ([Math]::Round($sz * 100)).ToString() + '%'; $mi.Tag = $sz; $mi.IsCheckable = $true
    $mi.Add_Click({ param($src) $script:scale = [double]$src.Tag; Apply-Scale; Save-Pos })
    [void]$ui.MiSize.Items.Add($mi)
}
$ui.Root.Add_MouseWheel({ param($src, $e)
    if (([Windows.Input.Keyboard]::Modifiers -band [Windows.Input.ModifierKeys]::Control) -ne 0) {
        $script:scale = [Math]::Round($script:scale + $(if ($e.Delta -gt 0) { 0.05 } else { -0.05 }), 2); Apply-Scale; Save-Pos; $e.Handled = $true
    } })

# ---------- اللغات / Languages ----------
$Strings = @{
  ar = @{ title='مراقب النظام'; ram='الرام'; cpu='المعالج'; gpu='كرت الشاشة'; cput='حرارة المعالج'; gput='حرارة كرت الشاشة'
          clean='تنظيف الرامات'; cleaning='جاري التنظيف…'; na='غير متاح'; needAdmin='يحتاج مسؤول'; close='إغلاق'
          stAdmin='وضع المسؤول ✓'; stUser='بدون صلاحيات مسؤول  •  من ⚙ الإعدادات شغّله كمسؤول'; settings='⚙  الإعدادات'
          miAdmin='إعادة التشغيل كمسؤول (للحرارة والتنظيف الكامل)'; size='الحجم  (أو Ctrl + عجلة الماوس)'; theme='التصميم'; desk='على سطح المكتب فقط (خلف البرامج، بكل الشاشات الافتراضية)'; miExit='خروج'; uacCancel='تم إلغاء التشغيل كمسؤول'
          freed='تم تحرير {0:0.00} GB  ({1} عملية)'; fullHint='  •  للتنظيف الكامل شغّله كمسؤول'; purgeFail='  •  تعذّر تفريغ الكاش'
          langBtn='English'; flow='RightToLeft' }
  en = @{ title='System Monitor'; ram='RAM'; cpu='CPU'; gpu='GPU'; cput='CPU temp'; gput='GPU temp'
          clean='Clean RAM'; cleaning='Cleaning…'; na='N/A'; needAdmin='Needs admin'; close='Close'
          stAdmin='Admin mode ✓'; stUser='Not admin  •  use ⚙ Settings to run as admin'; settings='⚙  Settings'
          miAdmin='Restart as admin (temps + full clean)'; size='Size  (or Ctrl + mouse wheel)'; theme='Theme'; desk='Desktop only (behind apps, on every virtual desktop)'; miExit='Exit'; uacCancel='Run as admin was cancelled'
          freed='Freed {0:0.00} GB  ({1} processes)'; fullHint='  •  run as admin for a full clean'; purgeFail='  •  could not purge cache'
          langBtn='عربي'; flow='LeftToRight' }
}
$script:lang = 'ar'
function T([string]$k) { $Strings[$script:lang][$k] }

$TrackW = 214.0
$bc = New-Object Windows.Media.BrushConverter
$brGreen = $bc.ConvertFrom('#3DDC84'); $brAmber = $bc.ConvertFrom('#F5B942'); $brRed = $bc.ConvertFrom('#FF5C5C')
function Set-Bar($fill, [double]$pct, [double]$warn = 60, [double]$hot = 85) {
    if ([double]::IsNaN($pct)) { $pct = 0 }
    $pct = [Math]::Max(0, [Math]::Min(100, $pct))
    $fill.Width = $TrackW * $pct / 100
    $fill.Background = if ($pct -ge $hot) { $brRed } elseif ($pct -ge $warn) { $brAmber } else { $brGreen }
}
# ---------- التصاميم / Themes ----------
$Themes = [ordered]@{
  dark  = @{ ar='داكن (الأصلي)'; en='Dark (original)'; bg='#EE161A21'; bd='#00000000'; bt=0; lbl='#B8C0CC'; val='#FFFFFF'; track='#2A303A'; title='#7FB2FF'
             btn='#2D6CDF'; btnFg='#FFFFFF'; sub='#2A303A'; subFg='#B8C0CC'; mut='#8A93A0'; ok='#3DDC84'; warn='#F5B942'; hot='#FF5C5C'; band=$false }
  light = @{ ar='فاتح'; en='Light'; bg='#F7FFFFFF'; bd='#DDE3E8'; bt=1; lbl='#5B6670'; val='#1B232A'; track='#E3E8EC'; title='#2563EB'
             btn='#2563EB'; btnFg='#FFFFFF'; sub='#EEF1F4'; subFg='#4B5563'; mut='#6B7280'; ok='#16A34A'; warn='#D97706'; hot='#DC2626'; band=$false }
  neon  = @{ ar='نيون'; en='Neon'; bg='#F205060A'; bd='#9900F0FF'; bt=1; lbl='#7FE9F0'; val='#F2FBFF'; track='#1A2230'; title='#FF2BD6'
             btn='#7A1FFF'; btnFg='#FFFFFF'; sub='#141826'; subFg='#7FE9F0'; mut='#6B7A90'; ok='#00F0FF'; warn='#FF2BD6'; hot='#FF3B5C'; band=$false }
  sadu  = @{ ar='السدو'; en='Sadu'; bg='#F51A1210'; bd='#9E1B1B'; bt=1; lbl='#D9C6A5'; val='#F6EEDF'; track='#3A2A24'; title='#E0B46A'
             btn='#9E1B1B'; btnFg='#F6EEDF'; sub='#2E211D'; subFg='#D9C6A5'; mut='#A8977E'; ok='#D9B77E'; warn='#E3872D'; hot='#FF4A3D'; band=$true }
  gold  = @{ ar='ذهبي'; en='Gold'; bg='#F2111111'; bd='#99D4AF37'; bt=1; lbl='#C9B37E'; val='#FFF4D6'; track='#2A2618'; title='#D4AF37'
             btn='#B8932A'; btnFg='#111111'; sub='#1E1C16'; subFg='#C9B37E'; mut='#8F8566'; ok='#D4AF37'; warn='#F0A030'; hot='#FF5C5C'; band=$false }
}
$script:theme = 'dark'
function Apply-Theme([string]$id) {
    if (-not $Themes.Contains($id)) { $id = 'dark' }
    $script:theme = $id; $t = $Themes[$id]
    $ui.Root.Background = $bc.ConvertFrom($t.bg); $ui.Root.BorderBrush = $bc.ConvertFrom($t.bd); $ui.Root.BorderThickness = New-Object Windows.Thickness($t.bt)
    $ui.TTitle.Foreground = $bc.ConvertFrom($t.title)
    foreach ($n in 'LRam','LCpu','LGpu','LCpuT','LGpuT') { $ui[$n].Foreground = $bc.ConvertFrom($t.lbl) }
    foreach ($n in 'VRam','VCpu','VGpu','VCpuT','VGpuT') { $ui[$n].Foreground = $bc.ConvertFrom($t.val) }
    foreach ($n in 'FRam','FCpu','FGpu','FCpuT','FGpuT') { $ui[$n].Parent.Background = $bc.ConvertFrom($t.track) }
    $ui.BtnClean.Background = $bc.ConvertFrom($t.btn); $ui.BtnClean.Foreground = $bc.ConvertFrom($t.btnFg)
    foreach ($n in 'BtnSettings','BtnLang') { $ui[$n].Background = $bc.ConvertFrom($t.sub); $ui[$n].Foreground = $bc.ConvertFrom($t.subFg) }
    $ui.BtnClose.Foreground = $bc.ConvertFrom($t.mut); $ui.Status.Foreground = $bc.ConvertFrom($t.mut)
    $script:brGreen = $bc.ConvertFrom($t.ok); $script:brAmber = $bc.ConvertFrom($t.warn); $script:brRed = $bc.ConvertFrom($t.hot)
    $bv = $(if ($t.band) { 'Visible' } else { 'Collapsed' }); $ui.BandTop.Visibility = $bv; $ui.BandBot.Visibility = $bv
    foreach ($mi in $ui.MiTheme.Items) { $mi.IsChecked = ($mi.Tag -eq $id) }
}
foreach ($id in $Themes.Keys) {
    $mi = New-Object Windows.Controls.MenuItem; $mi.Tag = $id; $mi.IsCheckable = $true; $mi.Header = $Themes[$id].ar
    $mi.Add_Click({ param($src) Apply-Theme ([string]$src.Tag); Save-Pos })
    [void]$ui.MiTheme.Items.Add($mi)
}

$inv = [Globalization.CultureInfo]::InvariantCulture
if ($isAdmin) { $ui.MiAdmin.Visibility = 'Collapsed' }
function Get-DefaultStatus { if ($isAdmin) { T 'stAdmin' } else { T 'stUser' } }
function Apply-Lang {
    $ui.MiSize.Header = T 'size'; $ui.MiDesk.Header = T 'desk'; $ui.MiTheme.Header = T 'theme'
    foreach ($mi in $ui.MiTheme.Items) { $mi.Header = $Themes[$mi.Tag][$script:lang] }
    $fd = [Windows.FlowDirection](T 'flow')
    $win.FlowDirection = $fd; $ui.Ctx.FlowDirection = $fd
    $ui.TTitle.Text = T 'title'; $ui.LRam.Text = T 'ram'; $ui.LCpu.Text = T 'cpu'; $ui.LGpu.Text = T 'gpu'
    $ui.LCpuT.Text = T 'cput'; $ui.LGpuT.Text = T 'gput'
    $ui.BtnClose.ToolTip = T 'close'; $ui.MiAdmin.Header = T 'miAdmin'; $ui.MiExit.Header = T 'miExit'
    $ui.BtnLang.Content = T 'langBtn'; $ui.BtnSettings.Content = T 'settings'
    if (-not $script:cleanTask) { $ui.BtnClean.Content = T 'clean' }
    $ui.Status.Text = Get-DefaultStatus; $script:statusUntil = [DateTime]::MinValue
    foreach ($v in 'VRam','VCpu','VGpu','VCpuT','VGpuT') { $ui[$v].Text = '…' }
}

# ---------- حفظ واسترجاع المكان واللغة ----------
function Save-Pos { try { @{ Left = $win.Left; Top = $win.Top; Lang = $script:lang; Scale = $script:scale; Desk = $script:desk; Theme = $script:theme } | ConvertTo-Json | Set-Content -Path $SettingsFile -Encoding UTF8 } catch {} }
$win.WindowStartupLocation = 'Manual'
$vs = [Windows.SystemParameters]
$win.Left = $vs::WorkArea.Right - 260; $win.Top = $vs::WorkArea.Top + 20
if (Test-Path $SettingsFile) {
    try {
        $s = Get-Content $SettingsFile -Raw | ConvertFrom-Json
        if ($s.Lang -eq 'en') { $script:lang = 'en' }
        if ($s.Scale) { $script:scale = [double]$s.Scale }
        if ($null -ne $s.Desk) { $script:desk = [bool]$s.Desk }
        if ($s.Theme) { $script:theme = [string]$s.Theme }
        $l = [double]$s.Left; $t = [double]$s.Top
        if ($l -ge $vs::VirtualScreenLeft - 50 -and $l -le ($vs::VirtualScreenLeft + $vs::VirtualScreenWidth - 60) -and
            $t -ge $vs::VirtualScreenTop - 10 -and $t -le ($vs::VirtualScreenTop + $vs::VirtualScreenHeight - 60)) { $win.Left = $l; $win.Top = $t }
    } catch {}
}

$script:cleanTask = $null; $script:statusUntil = [DateTime]::MinValue
Apply-Lang
Apply-Scale
Set-Desk $script:desk
Apply-Theme $script:theme
$ui.MiDesk.Add_Click({ Set-Desk $ui.MiDesk.IsChecked; Save-Pos })
$ui.BtnSettings.Add_Click({ try { [void]$win.Activate(); $ui.Ctx.PlacementTarget = $ui.BtnSettings; $ui.Ctx.Placement = 'Top'; $ui.Ctx.IsOpen = $true } catch { Add-Content (Join-Path $DataDir 'diag.txt') ("SETTINGS ERR " + $_.Exception.Message) -Encoding UTF8 } })
$ui.BtnLang.Add_Click({ $script:lang = if ($script:lang -eq 'ar') { 'en' } else { 'ar' }; Apply-Lang; Save-Pos })
$ui.Root.Add_MouseLeftButtonDown({ try { $win.DragMove() } catch {}; Save-Pos })
$ui.BtnClose.Add_Click({ $win.Close() })
$ui.MiExit.Add_Click({ $win.Close() })
$ui.MiAdmin.Add_Click({
    try {
        $script:mutex.ReleaseMutex(); $script:mutex.Dispose(); $script:mutex = $null
        Start-Process -FilePath $conhost -ArgumentList $launchArgs -Verb RunAs
        $win.Close()
    } catch {
        $cn = $false
        $script:mutex = New-Object System.Threading.Mutex($true, 'Local\SysWidget_SingleInstance', [ref]$cn)
        $ui.Status.Text = T 'uacCancel'
    }
})

# ---------- التنظيف ----------
$script:cleanTask = $null; $script:usedBefore = 0; $script:statusUntil = [DateTime]::MinValue
function Get-UsedBytes { $m = [SysW]::Mem(); [double]($m[0] - $m[1]) }
$ui.BtnClean.Add_Click({
    if ($script:cleanTask) { return }
    $script:usedBefore = Get-UsedBytes
    $ui.BtnClean.IsEnabled = $false; $ui.BtnClean.Content = T 'cleaning'
    $script:cleanTask = [SysW]::CleanAsync($isAdmin)
})

# ---------- قراءة كرت الشاشة (AMD / NVIDIA / Intel) وحرارة المعالج بالخلفية ----------
# GPU usage the way Task Manager reads it, GPU temperature through D3DKMT (works on AMD), CPU temperature from
# LibreHardwareMonitor if it runs, else Windows' thermal zone. Used when nvidia-smi / the HP BIOS are not there.
$sens = [hashtable]::Synchronized(@{ run = $true; gpu = $null; gt = $null; ct = $null })
$sensJob = {
    param($sens)
    $ErrorActionPreference = 'SilentlyContinue'
    try {
        if (-not ('SWKmt' -as [type])) {
            Add-Type -TypeDefinition @"
using System; using System.Runtime.InteropServices;
public static class SWKmt {
    [StructLayout(LayoutKind.Sequential)] struct AdapterInfo { public uint hAdapter; public uint LuidLow; public int LuidHigh; public uint NumOfSources; public int Precise; }
    [StructLayout(LayoutKind.Sequential)] struct Enum2 { public uint NumAdapters; public IntPtr pAdapters; }
    [StructLayout(LayoutKind.Sequential)] struct Query { public uint hAdapter; public int Type; public IntPtr pData; public uint Size; }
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
    // temperature = byte 56 of D3DKMT_ADAPTER_PERFDATA, tenths of a degree; newer drivers want a bigger buffer
    static readonly int[] Sizes = { 64, 72, 80, 96, 128, 256 };
    static int goodSize = 0;
    static double ReadTemp(uint h, IntPtr p, int size, out int status) {
        for (int i = 0; i < 512; i++) Marshal.WriteByte(p, i, 0);
        Query q = new Query(); q.hAdapter = h; q.Type = 62; q.pData = p; q.Size = (uint)size;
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
}
"@
        }
    } catch {}
    $n = 0
    while ($sens.run) {
        try {
            $e = @(Get-CimInstance Win32_PerfFormattedData_GPUPerformanceCounters_GPUEngine)
            if ($e.Count) {
                $g = ($e | Group-Object { $_.Name -replace '^pid_\d+_', '' } | ForEach-Object { ($_.Group | Measure-Object UtilizationPercentage -Sum).Sum } | Measure-Object -Maximum).Maximum
                $sens.gpu = [math]::Min(100, [double]$g)
            }
            if ($n % 2 -eq 0) {
                $ct = $null; $gt = $null
                foreach ($ns in 'root\LibreHardwareMonitor', 'root\OpenHardwareMonitor') {
                    $sen = @(Get-CimInstance -Namespace $ns -ClassName Sensor -Filter "SensorType='Temperature'")
                    if ($sen.Count) {
                        $cs = @($sen | Where-Object { $_.Identifier -match 'cpu' }); $pk = @($cs | Where-Object { $_.Name -match 'Package|Tctl|Tdie' })
                        if ($pk.Count) { $ct = [double]$pk[0].Value } elseif ($cs.Count) { $ct = [double]($cs | Measure-Object Value -Maximum).Maximum }
                        $gs = @($sen | Where-Object { $_.Identifier -match 'gpu' }); $gc = @($gs | Where-Object { $_.Name -match 'Core|Edge' })
                        if ($gc.Count) { $gt = [double]$gc[0].Value } elseif ($gs.Count) { $gt = [double]($gs | Measure-Object Value -Maximum).Maximum }
                        break
                    }
                }
                if ($null -eq $ct) {
                    $z = @(Get-CimInstance Win32_PerfFormattedData_Counters_ThermalZoneInformation)
                    if ($z.Count) {
                        $k = ($z | ForEach-Object { if ($_.HighPrecisionTemperature) { $_.HighPrecisionTemperature / 10 } else { [double]$_.Temperature } } | Measure-Object -Maximum).Maximum
                        if ($k -gt 200) { $ct = $k - 273.15 }
                    }
                }
                if ($null -eq $gt -and ('SWKmt' -as [type])) { try { $v = [SWKmt]::MaxTemp(); if ($v -gt 0) { $gt = $v } } catch {} }
                if ($null -ne $ct -and ($ct -lt 5 -or $ct -gt 125)) { $ct = $null }
                if ($null -ne $gt -and ($gt -lt 5 -or $gt -gt 125)) { $gt = $null }
                $sens.ct = $ct; $sens.gt = $gt
            }
            $n++
        } catch {}
        Start-Sleep -Milliseconds 1500
    }
}
$sensRs = [runspacefactory]::CreateRunspace(); $sensRs.Open()
$sensPs = [powershell]::Create(); $sensPs.Runspace = $sensRs
[void]$sensPs.AddScript($sensJob).AddArgument($sens); [void]$sensPs.BeginInvoke()

# ---------- التحديث الدوري ----------
$script:tick = 0; $script:cpuT = $null
[void][SysW]::Cpu()
$timer = New-Object Windows.Threading.DispatcherTimer
$timer.Interval = [TimeSpan]::FromMilliseconds(1500)
$timer.Add_Tick({
        Update-GameHide; if ($script:gameHidden) { return }
    try {
        $script:tick++
        $m = [SysW]::Mem(); $tot = [double]$m[0]; $used = $tot - [double]$m[1]
        $rp = 100 * $used / $tot
        $ui.VRam.Text = [string]::Format($inv, '{0:0.0} / {1:0.0} GB   {2:0}%', $used / 1GB, $tot / 1GB, $rp)
        Set-Bar $ui.FRam $rp 70 90

        $c = [SysW]::Cpu()
        $ui.VCpu.Text = [string]::Format($inv, '{0:0}%', $c); Set-Bar $ui.FCpu $c

        $g = [SysW]::Gpu()
        if ($g) {
            if ([double]::IsNaN($g[1])) { $ui.VGpu.Text = (T 'na') } else { $ui.VGpu.Text = [string]::Format($inv, '{0:0}%', $g[1]) }
            Set-Bar $ui.FGpu $g[1]
            if ([double]::IsNaN($g[0])) { $ui.VGpuT.Text = (T 'na') } else { $ui.VGpuT.Text = [string]::Format($inv, '{0:0}°C', $g[0]) }
            Set-Bar $ui.FGpuT $g[0] 75 87
        } elseif ($null -ne $sens.gpu -or $null -ne $sens.gt) {
            if ($null -ne $sens.gpu) { $ui.VGpu.Text = [string]::Format($inv, '{0:0}%', $sens.gpu); Set-Bar $ui.FGpu $sens.gpu } else { $ui.VGpu.Text = (T 'na') }
            if ($null -ne $sens.gt) { $ui.VGpuT.Text = [string]::Format($inv, '{0:0}°C', $sens.gt); Set-Bar $ui.FGpuT $sens.gt 75 87 } elseif ($script:tick -gt 4) { $ui.VGpuT.Text = (T 'na') }
        } elseif ($script:tick -gt 4) { $ui.VGpu.Text = (T 'na'); $ui.VGpuT.Text = (T 'na') }

        # CPU temp: HP BIOS (admin) if it answers, else LibreHardwareMonitor / Windows thermal zone
        if ($script:hpOk -and $script:tick % 2 -eq 1) { $script:cpuT = Get-CpuTemp }
        $ct = $(if ($script:hpOk -and $null -ne $script:cpuT) { $script:cpuT } else { $sens.ct })
        if ($null -ne $ct) { $ui.VCpuT.Text = [string]::Format($inv, '{0:0}°C', $ct); Set-Bar $ui.FCpuT $ct 75 90 }
        elseif ($script:tick -gt 4) { $ui.VCpuT.Text = (T 'na') }

        if ($script:cleanTask -and $script:cleanTask.IsCompleted) {
            $r = $script:cleanTask.Result; $script:cleanTask = $null
            $freed = ($script:usedBefore - $used) / 1GB
            $msg = [string]::Format($inv, (T 'freed'), [Math]::Max(0, $freed), $r[0])
            if ($r[1] -eq -2) { $msg += T 'fullHint' }
            elseif ($r[1] -lt 0 -or ($r[1] -band 4) -eq 0) { $msg += T 'purgeFail' }
            $ui.Status.Text = $msg; $script:statusUntil = (Get-Date).AddSeconds(8)
            $ui.BtnClean.IsEnabled = $true; $ui.BtnClean.Content = T 'clean'
            if ($Diag) { Add-Content (Join-Path $DataDir 'diag.txt') ("CLEAN before={0:0.00}GB after={1:0.00}GB trimmed={2} purge={3}" -f ($script:usedBefore/1GB), ($used/1GB), $r[0], $r[1]) -Encoding UTF8 }
        } elseif ($script:statusUntil -ne [DateTime]::MinValue -and (Get-Date) -gt $script:statusUntil) {
            $ui.Status.Text = Get-DefaultStatus; $script:statusUntil = [DateTime]::MinValue
        }

        if ($Diag) {
            Set-Content (Join-Path $DataDir 'diag.txt.last') ("admin=$isAdmin RAM=$($ui.VRam.Text) CPU=$($ui.VCpu.Text) GPU=$($ui.VGpu.Text) CPUT=$($ui.VCpuT.Text) GPUT=$($ui.VGpuT.Text) hpOk=$($script:hpOk)") -Encoding UTF8
        }
        if (-not $script:desk -and -not $win.Topmost) { $win.Topmost = $true }
    } catch {
        if ($Diag) { Add-Content (Join-Path $DataDir 'diag.txt') ("ERR " + $_.Exception.Message) -Encoding UTF8 }
    }
})

$win.Add_Closing({ Save-Pos; $timer.Stop(); [SysW]::GpuStop(); $sens.run = $false })
$win.Add_SourceInitialized({
    try {
        $script:hwnd = (New-Object Windows.Interop.WindowInteropHelper $win).Handle
        $script:hookDel = [Delegate]::CreateDelegate([Windows.Interop.HwndSourceHook], [SWDesk].GetMethod('Hook'))
        [Windows.Interop.HwndSource]::FromHwnd($script:hwnd).AddHook($script:hookDel)
        if ($script:desk) { [SWDesk]::Apply($script:hwnd, $true) }
    } catch {}
    $timer.Start()
})
$app = New-Object Windows.Application; $app.ShutdownMode = 'OnExplicitShutdown'
$win.Add_Closed({ $app.Shutdown() })
$win.Show(); [void]$app.Run()
[SysW]::GpuStop()
if ($script:mutex) { try { $script:mutex.ReleaseMutex() } catch {}; $script:mutex.Dispose() }
