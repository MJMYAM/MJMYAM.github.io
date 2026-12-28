# SysWidget updater: puts the new SysWidget.ps1 in your SysWidget folder (old one kept as .bak) and starts it.
# Run in PowerShell as administrator:
#   irm https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/install-syswidget.ps1 | iex
$ErrorActionPreference = 'Stop'
$dir = @("$env:USERPROFILE\OneDrive\Desktop\SysWidget", "$env:USERPROFILE\Desktop\SysWidget") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $dir) { throw 'SysWidget folder not found on the Desktop' }
$dst = Join-Path $dir 'SysWidget.ps1'
$url = 'https://raw.githubusercontent.com/MJMYAM/MJMYAM.github.io/claude/youthful-thompson-d2i563/desktop-monitor/SysWidget.ps1'
$tmp = "$dst.new"
Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing
if (-not (Select-String -Path $tmp -Pattern 'SWDesk' -Quiet)) { Remove-Item $tmp; throw 'download looks incomplete, try again' }
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" |
  Where-Object { $_.CommandLine -like '*SysWidget.ps1*' -and $_.ProcessId -ne $PID } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 800
if (Test-Path $dst) { Copy-Item $dst "$dst.bak" -Force }
Move-Item -LiteralPath $tmp -Destination $dst -Force
$lnk = Get-ChildItem $dir -Filter '*Admin*.lnk' -ErrorAction SilentlyContinue | Select-Object -First 1
if ($lnk) { Start-Process -FilePath $lnk.FullName }
else { Start-Process -FilePath "$env:WINDIR\System32\conhost.exe" -ArgumentList "--headless `"$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe`" -NoProfile -ExecutionPolicy Bypass -STA -File `"$dst`"" -Verb RunAs }
Write-Host 'SysWidget updated and started (old copy: SysWidget.ps1.bak)' -ForegroundColor Green
