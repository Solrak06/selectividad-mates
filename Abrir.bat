@echo off
rem Abre la web en el navegador. Con Python usa un servidor local (necesario para Ollama); sin Python abre el archivo.
cd /d "%~dp0"
title Selectividad
where python >nul 2>nul && python -c "" >nul 2>nul && (python herramientas\servidor.py --abrir & goto :eof)
start "" "%~dp0index.html"
