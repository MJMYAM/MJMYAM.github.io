# Moves SysWidget out of OneDrive into %LOCALAPPDATA%\SysWidget, fixes the shortcut and start-with-Windows.
# Run in PowerShell as administrator:
#   irm https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/move-syswidget.ps1 | iex
$ErrorActionPreference = 'Stop'
$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { Write-Host 'Please open PowerShell as administrator and run the command again.' -ForegroundColor Red; return }

$oldDirs = @("$env:USERPROFILE\OneDrive\Desktop\SysWidget", "$env:USERPROFILE\Desktop\SysWidget") | Where-Object { Test-Path "$_\SysWidget.ps1" }
# the newest version (the one with themes) wins
$src = $oldDirs | Where-Object { Select-String -Path "$_\SysWidget.ps1" -Pattern 'MiTheme' -Quiet } | Select-Object -First 1
if (-not $src) { $src = $oldDirs | Select-Object -First 1 }
if (-not $src) { throw 'SysWidget.ps1 not found' }
$dst = Join-Path $env:LOCALAPPDATA 'SysWidget'
Write-Host "From: $src"
Write-Host "To:   $dst"

# 1) close the running widget
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" |
  Where-Object { $_.CommandLine -like '*SysWidget.ps1*' -and $_.ProcessId -ne $PID } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 800

# 2) copy the widget + its icons to the local folder
New-Item -ItemType Directory -Path $dst -Force | Out-Null
Copy-Item "$src\SysWidget.ps1" "$dst\SysWidget.ps1" -Force
if (Test-Path "$src\icons") { Copy-Item "$src\icons" $dst -Recurse -Force }
$ps1 = "$dst\SysWidget.ps1"

# 3) old SysWidget files are not deleted: they go to SysWidget\old (other widgets in those folders are left alone)
$i = 0
foreach ($d in $oldDirs) {
  $i++; $keep = Join-Path $dst "old\$i"
  New-Item -ItemType Directory -Path $keep -Force | Out-Null
  Get-ChildItem $d -File | Where-Object { $_.Name -like 'SysWidget*' } | Move-Item -Destination $keep -Force
}

# 4) start with Windows: point the existing setup at the new place
$conhost = "$env:WINDIR\System32\conhost.exe"
$psExe = "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe"
$args1 = "--headless `"$psExe`" -NoProfile -ExecutionPolicy Bypass -STA -File `"$ps1`""
$startupLnk = Join-Path ([Environment]::GetFolderPath('Startup')) 'SysWidget.lnk'
$hadTask = [bool](Get-ScheduledTask -TaskName 'SysWidget' -ErrorAction SilentlyContinue)
$hadLnk = Test-Path $startupLnk
if ($hadTask -or $hadLnk) {
  Remove-Item $startupLnk -ErrorAction SilentlyContinue
  & $psExe -NoProfile -ExecutionPolicy Bypass -File $ps1 -InstallStartup | Out-Null
  Write-Host 'Start with Windows: updated to the new place.'
}

# 5) one shortcut on the desktop + Start menu (runs as admin, like before)
$ico = if (Test-Path "$dst\icons\system.ico") { "$dst\icons\system.ico" } else { "$env:WINDIR\System32\imageres.dll,143" }
$desk = [Environment]::GetFolderPath('Desktop')
Get-ChildItem $desk -Filter 'SysWidget*.lnk' -ErrorAction SilentlyContinue | Remove-Item -Force
foreach ($lnk in "$desk\SysWidget.lnk", "$([Environment]::GetFolderPath('Programs'))\SysWidget.lnk") {
  $sc = (New-Object -ComObject WScript.Shell).CreateShortcut($lnk)
  $sc.TargetPath = $conhost; $sc.Arguments = $args1; $sc.WorkingDirectory = $dst
  $sc.IconLocation = $ico; $sc.WindowStyle = 7; $sc.Description = 'SysWidget'; $sc.Save()
  $b = [IO.File]::ReadAllBytes($lnk); $b[0x15] = $b[0x15] -bor 0x20; [IO.File]::WriteAllBytes($lnk, $b)   # run as admin
}

# 6) start it
Start-Process $conhost -ArgumentList $args1 -WorkingDirectory $dst
Write-Host ''
Write-Host "Done. SysWidget now lives in $dst (not in OneDrive)." -ForegroundColor Green
Write-Host 'Your design, size and position are kept.' -ForegroundColor Green
