# Script para iniciar o servidor BioCode no Windows (PowerShell)
# Uso: .\start.ps1

Write-Host ""
Write-Host "========================================"
Write-Host "   BioCode - Servidor Local (PowerShell)" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Verifica se Python está instalado
try {
    $pythonVersion = python --version 2>&1
    Write-Host "[OK] Python encontrado: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERRO] Python nao encontrado!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Solucoes:" -ForegroundColor Yellow
    Write-Host "1. Instale Python em: https://www.python.org/downloads/"
    Write-Host "2. Certifique-se de marcar 'Add Python to PATH' durante instalacao"
    Write-Host "3. Reinicie este script apos instalar Python"
    Write-Host ""
    Read-Host "Pressione Enter para sair"
    exit 1
}

# Obtém o diretório do script
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

Write-Host "[INFO] Iniciando servidor em http://localhost:8000" -ForegroundColor Cyan
Write-Host "[INFO] Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
Write-Host ""

# Abre o navegador automaticamente
Start-Sleep -Seconds 2
Start-Process "http://localhost:8000"

# Inicia o servidor Python
python -m http.server 8000
