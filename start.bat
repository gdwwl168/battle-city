@echo off
cd /d "%~dp0build\0.3.0"
echo Battle City - http://127.0.0.1:8767/
echo (no right-side about panel)
start "" "http://127.0.0.1:8767/?v=21"
python -m http.server 8767 --bind 127.0.0.1
pause
