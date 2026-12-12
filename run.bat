@echo off
chcp 65001 >nul
title EMPIRE ATM
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8

where python >nul 2>nul
if %errorlevel%==0 (
    python server.py
) else (
    py server.py
)
pause
