@echo off
chcp 65001 >nul
cd /d "%~dp0"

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

echo Собираю сайт в папку site...
call npm run build
if errorlevel 1 (
  echo Сборка не удалась, смотрите ошибки выше.
  pause
  exit /b 1
)
echo.
echo Готово. Откройте index.html через Live Server или двойным щелчком по site\index.html.
pause
