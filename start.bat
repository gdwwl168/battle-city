@echo off
cd /d "%~dp0build\0.3.0"
echo Battle City feichao93 - http://127.0.0.1:8767/
start "" "http://127.0.0.1:8767/"
python -m http.server 8767 --bind 127.0.0.1
pause
