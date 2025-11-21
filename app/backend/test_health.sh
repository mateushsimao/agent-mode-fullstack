#!/usr/bin/env bash

# Script simples para testar o endpoint /health
# Uso: ./test_health.sh [PORT]

PORT=${1:-3000}
URL="http://localhost:${PORT}/health"

resp=$(curl -sS -w "%{http_code}" -o /tmp/health_resp.txt "$URL")
body=$(cat /tmp/health_resp.txt 2>/dev/null || true)

if [ "$resp" = "200" ]; then
  echo "Status: 200 OK"
  echo "Resposta body: $body"
  # opcional: verificar se body contém "status":"ok"
  echo "$body" | grep -q '"status" *: *"ok"' && echo "JSON válido: status ok" || echo "Aviso: body não contém status ok"
  exit 0
else
  echo "Falha: status HTTP $resp"
  echo "Resposta body: $body"
  exit 2
fi
