@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo.
    echo npm install failed. Run this file from Command Prompt, not PowerShell.
    pause
    exit /b 1
  )
)
echo.
echo Starting YAO FITNESS...
echo Open http://localhost:3000 in your browser.
echo Close this window to stop the server.
call npm.cmd start
pause
