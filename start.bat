@echo off
REM Script para iniciar o servidor BioCode no Windows
REM Abre automaticamente o navegador em http://localhost:8000

setlocal enabledelayedexpansion

echo.
echo ========================================
echo   BioCode - Servidor Local
echo ========================================
echo.

REM Verifica se Python está instalado
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Python nao encontrado!
    echo.
    echo Solucoes:
    echo 1. Instale Python em: https://www.python.org/downloads/
    echo 2. Certifique-se de marcar "Add Python to PATH" durante instalacao
    echo 3. Reinicie este script apos instalar Python
    echo.
    pause
    exit /b 1
)

REM Obtém o diretório do script
cd /d "%~dp0"

REM Tenta iniciar o servidor
echo [INFO] Iniciando servidor em http://localhost:8000
echo [INFO] Pressione Ctrl+C para parar o servidor
echo.

REM Abre o navegador automaticamente (Windows 10+)
timeout /t 2 /nobreak >nul
start http://localhost:8000

REM Inicia o servidor Python
python -m http.server 8000

pause
