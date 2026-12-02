@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js est introuvable.
  pause
  exit /b 1
)
if not exist "node_modules\vite\package.json" (
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
call npm.cmd run recette:build
if errorlevel 1 (
  echo La compilation locale a echoue.
  pause
  exit /b 1
)
node scripts\lancer-portfolio.mjs %*
if errorlevel 1 (
  pause
  exit /b 1
)
