# SysWidget setup: installs to %LOCALAPPDATA%\SysWidget, shortcuts on Desktop + Start menu, start with Windows (as admin).
#   setup.ps1            install / update
#   setup.ps1 -Uninstall remove everything (your saved settings are kept)
param([switch]$Uninstall)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) {
  $a = "-NoProfile -ExecutionPolicy Bypass -File `"$($MyInvocation.MyCommand.Path)`"" + $(if ($Uninstall) { ' -Uninstall' } else { '' })
  try { Start-Process powershell.exe -ArgumentList $a -Verb RunAs } catch { Write-Host 'Cancelled: administrator permission is needed.' -ForegroundColor Red; Start-Sleep 4 }
  return
}
$dst = Join-Path $env:LOCALAPPDATA 'SysWidget'
$ps1 = Join-Path $dst 'SysWidget.ps1'
$conhost = "$env:WINDIR\System32\conhost.exe"
$psExe = "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe"
$runArgs = "--headless `"$psExe`" -NoProfile -ExecutionPolicy Bypass -STA -File `"$ps1`""
$links = @("$([Environment]::GetFolderPath('Desktop'))\SysWidget.lnk", "$([Environment]::GetFolderPath('Programs'))\SysWidget.lnk")
# a SysWidget.exe on the desktop (made by syswidget-noarrow.ps1) replaces the desktop shortcut
$deskExe = "$([Environment]::GetFolderPath('Desktop'))\SysWidget.exe"

function Stop-Widget {
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" |
    Where-Object { $_.CommandLine -like '*SysWidget.ps1*' -and $_.ProcessId -ne $PID } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Start-Sleep -Milliseconds 800
}

try {
  Stop-Widget
  if ($Uninstall) {
    Unregister-ScheduledTask -TaskName 'SysWidget' -Confirm:$false -ErrorAction SilentlyContinue
    Remove-Item (Join-Path ([Environment]::GetFolderPath('Startup')) 'SysWidget.lnk') -ErrorAction SilentlyContinue
    foreach ($l in $links + $deskExe) { Remove-Item $l -ErrorAction SilentlyContinue }
    Remove-Item $dst -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host 'SysWidget removed.' -ForegroundColor Green
  } else {
    if (-not (Test-Path (Join-Path $here 'SysWidget.ps1'))) { throw 'Extract the ZIP first (right-click > Extract All), then run Install.cmd from the extracted folder.' }
    New-Item -ItemType Directory -Path $dst -Force | Out-Null
    Copy-Item (Join-Path $here 'SysWidget.ps1') $ps1 -Force
    if (Test-Path (Join-Path $here 'icons')) { Copy-Item (Join-Path $here 'icons') $dst -Recurse -Force }
    Get-ChildItem $dst -Recurse -File | Unblock-File
    $ico = if (Test-Path "$dst\icons\system.ico") { "$dst\icons\system.ico" } else { "$env:WINDIR\System32\imageres.dll,143" }
    foreach ($l in $links) {
      if ((Test-Path $deskExe) -and $l -like "$([Environment]::GetFolderPath('Desktop'))*") { continue }
      $sc = (New-Object -ComObject WScript.Shell).CreateShortcut($l)
      # keep an icon the user picked before (one of the icons\N.ico files)
      $prev = ($sc.IconLocation -split ',')[0]
      if ($prev -like "$dst\icons\*" -and (Test-Path $prev)) { $ico = $prev }
      $sc.TargetPath = $conhost; $sc.Arguments = $runArgs; $sc.WorkingDirectory = $dst
      $sc.IconLocation = $ico; $sc.WindowStyle = 7; $sc.Description = 'SysWidget'; $sc.Save()
      $b = [IO.File]::ReadAllBytes($l); $b[0x15] = $b[0x15] -bor 0x20; [IO.File]::WriteAllBytes($l, $b)   # run as admin
    }
    Remove-Item (Join-Path ([Environment]::GetFolderPath('Startup')) 'SysWidget.lnk') -ErrorAction SilentlyContinue
    & $psExe -NoProfile -ExecutionPolicy Bypass -File $ps1 -InstallStartup | Out-Null
    Start-Process $conhost -ArgumentList $runArgs -WorkingDirectory $dst
    Write-Host "SysWidget installed in $dst and started." -ForegroundColor Green
    Write-Host 'It starts with Windows. Shortcut: Desktop + Start menu.' -ForegroundColor Green
  }
} catch {
  Write-Host ('Error: ' + $_.Exception.Message) -ForegroundColor Red
}
Start-Sleep 5
