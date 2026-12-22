@echo off
cd /d "%~dp0"
set "BINNODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%BINNODE%" set "BINNODE=node"
"%BINNODE%" server.cjs --open
if errorlevel 1 pause
