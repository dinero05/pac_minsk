@echo off
cd /d "%~dp0"

rem Stop an old dev server of this project that may still hold port 5173
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -like '*pac_minsk*vite*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"

where node >nul 2>nul
if errorlevel 1 (
  echo Нужен Node.js: https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Устанавливаю зависимости...
  call npm install
)

start "" "http://127.0.0.1:5173/"
call npm run dev
