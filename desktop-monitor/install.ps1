# DeviceMonitor installer: downloads the widget to %LOCALAPPDATA%\DeviceMonitor, closes an old copy and starts it.
# Run with:  irm https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/install.ps1 | iex
$ErrorActionPreference = 'Stop'
$dir = Join-Path $env:LOCALAPPDATA 'DeviceMonitor'
$dst = Join-Path $dir 'DeviceMonitor.cmd'
$url = 'https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/DeviceMonitor.cmd'
New-Item -ItemType Directory -Path $dir -Force | Out-Null
$tmp = "$dst.new"
Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing
if ((Get-Item $tmp).Length -lt 10000) { throw 'download looks incomplete, try again' }
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" |
  Where-Object { $_.CommandLine -like '*DeviceMonitor.cmd*' -and $_.ProcessId -ne $PID } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 800
Move-Item -LiteralPath $tmp -Destination $dst -Force
Start-Process -FilePath $dst -WorkingDirectory $dir
Write-Host 'DeviceMonitor installed and started.' -ForegroundColor Green
