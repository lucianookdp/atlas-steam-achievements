@echo off
title Atlas - Read only
cd /d "%~dp0"
if not exist "%~dp0server.js" (
  echo ERROR: server.js is not next to this file.
  echo Open "Somente leitura.cmd" inside the Atlas folder.
  echo To open it from the Desktop, create a SHORTCUT to it instead of copying the file.
  pause
  exit /b 1
)
set "ATLAS_READ_ONLY=1"
echo ATLAS - Read only
echo.
echo Atlas will open in your browser with unlocking switched off.
echo If it does not open, go to http://127.0.0.1:47621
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
