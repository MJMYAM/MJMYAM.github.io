# One-line install / update of SysWidget:
#   irm https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/get-syswidget.ps1 | iex
$ErrorActionPreference = 'Stop'
$zip = Join-Path $env:TEMP 'SysWidget.zip'
$dir = Join-Path $env:TEMP 'SysWidget-setup'
Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/SysWidget.zip' -OutFile $zip
Remove-Item $dir -Recurse -Force -ErrorAction SilentlyContinue
Expand-Archive -Path $zip -DestinationPath $dir -Force
Get-ChildItem $dir -Recurse -File | Unblock-File
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File (Join-Path $dir 'setup.ps1')
