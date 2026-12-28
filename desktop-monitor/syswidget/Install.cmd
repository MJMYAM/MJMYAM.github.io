@echo off
rem Install or update SysWidget (asks for administrator permission)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup.ps1"
