# Desktop icon for SysWidget without the shortcut arrow: a tiny launcher .exe (with the chosen icon) replaces the .lnk.
# Also puts Windows' normal arrow setting back (a blank arrow shows as a black square on some PCs).
# Run in PowerShell as administrator:
#   irm https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/syswidget-noarrow.ps1 | iex
$ErrorActionPreference = 'Stop'
$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { Write-Host 'Please open PowerShell as administrator and run the command again.' -ForegroundColor Red; return }

# 1) undo the arrow change
Remove-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer\Shell Icons' -Name '29' -ErrorAction SilentlyContinue
Remove-Item "$env:WINDIR\blank.ico" -Force -ErrorAction SilentlyContinue

# 2) icon: the one on the current desktop shortcut, else the Sadu gauge (2b)
$dir = Join-Path $env:LOCALAPPDATA 'SysWidget'
$desk = [Environment]::GetFolderPath('Desktop')
$lnk = Join-Path $desk 'SysWidget.lnk'
$ico = $null
if (Test-Path $lnk) { $p = ((New-Object -ComObject WScript.Shell).CreateShortcut($lnk).IconLocation -split ',')[0]; if ($p -like '*.ico' -and (Test-Path $p)) { $ico = $p } }
if (-not $ico) {
  $ico = Join-Path $dir 'icons\2b.ico'
  if (-not (Test-Path $ico)) {
    New-Item -ItemType Directory (Split-Path $ico) -Force | Out-Null
    Invoke-WebRequest -UseBasicParsing 'https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/syswidget/icons/2b.ico' -OutFile $ico
  }
}

# 3) build SysWidget.exe on the desktop (starts the widget as admin, like the shortcut did)
$src = @'
using System;
using System.Diagnostics;
static class SysWidgetLauncher {
    static void Main() {
        string w = Environment.GetEnvironmentVariable("WINDIR");
        string ps1 = Environment.GetEnvironmentVariable("LOCALAPPDATA") + "\\SysWidget\\SysWidget.ps1";
        string args = string.Format("--headless \"{0}\\System32\\WindowsPowerShell\\v1.0\\powershell.exe\" -NoProfile -ExecutionPolicy Bypass -STA -File \"{1}\"", w, ps1);
        ProcessStartInfo si = new ProcessStartInfo(w + "\\System32\\conhost.exe", args);
        si.UseShellExecute = true; si.Verb = "runas"; si.WindowStyle = ProcessWindowStyle.Hidden;
        si.WorkingDirectory = Environment.GetEnvironmentVariable("LOCALAPPDATA") + "\\SysWidget";
        try { Process.Start(si); } catch { }
    }
}
'@
$exe = Join-Path $desk 'SysWidget.exe'
Remove-Item $exe -Force -ErrorAction SilentlyContinue
$cp = New-Object System.CodeDom.Compiler.CompilerParameters
[void]$cp.ReferencedAssemblies.Add('System.dll')
$cp.GenerateExecutable = $true
$cp.OutputAssembly = $exe
$cp.CompilerOptions = "/target:winexe /win32icon:`"$ico`""
Add-Type -TypeDefinition $src -CompilerParameters $cp
if (-not (Test-Path $exe)) { throw 'could not build SysWidget.exe' }

# 4) the desktop shortcut (with the arrow) is no longer needed
Remove-Item $lnk -Force -ErrorAction SilentlyContinue
ie4uinit.exe -show
Write-Host 'Done: SysWidget.exe is on your desktop (no arrow). Restart the PC once to clear the black squares.' -ForegroundColor Green
