@echo off
setlocal
cd /d "%~dp0source"
where node >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 20.9 or newer and try again.
  pause
  exit /b 1
)
if not exist "node_modules\next\package.json" (
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Open http://localhost:3000 after the server is ready.
call npm.cmd run dev -- --hostname 127.0.0.1
pause
