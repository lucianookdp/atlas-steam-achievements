@echo off
title Atlas - Steam Achievements
cd /d "%~dp0"
if not exist "%~dp0server.js" (
  echo ERROR: server.js is not next to this file.
  echo Open "Abrir Atlas.cmd" inside the Atlas folder.
  echo To open it from the Desktop, create a SHORTCUT to it instead of copying the file.
  pause
  exit /b 1
)
set "ATLAS_READ_ONLY="
echo ATLAS - Steam Achievements
echo.
echo Atlas will open in your browser.
echo If it does not open, go to http://127.0.0.1:47621
echo Nothing is sent to Steam until you choose achievements and confirm.
echo To quit, close this window.
echo.
if exist "%~dp0runtime\node.exe" (
  "%~dp0runtime\node.exe" "%~dp0server.js"
) else (
  where node >nul 2>nul
  if errorlevel 1 (
    echo Node.js 18 or newer was not found.
    echo Install it from https://nodejs.org/ and open this file again.
    pause
    exit /b 1
  )
  node "%~dp0server.js"
)
if errorlevel 1 pause
