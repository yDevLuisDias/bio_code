#!/usr/bin/env bash
# Script simples para iniciar um servidor HTTP local na porta 8000
set -e
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT_DIR"
PORT=8000
if command -v python3 >/dev/null 2>&1; then
  echo "Iniciando servidor: http://localhost:$PORT"
  exec python3 -m http.server $PORT
elif command -v python >/dev/null 2>&1; then
  echo "Iniciando servidor: http://localhost:$PORT"
  exec python -m http.server $PORT
else
  echo "Python nao encontrado. Instale Python 3 ou use npm start com live-server." >&2
  exit 1
fi
