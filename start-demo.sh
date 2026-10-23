#!/usr/bin/env bash
# Sobe o backend (Docker) e o frontend (Next.js dev server) pra testar/demonstrar o app.
# Uso: ./start-demo.sh

set -e

BACKEND_DIR="$HOME/Downloads/nomio"
FRONTEND_DIR="$HOME/front/nomio-frontend"

echo "==> Subindo backend (Docker: postgres, webserver, metabase)..."
(cd "$BACKEND_DIR" && docker compose up -d)

echo "==> Aguardando o backend responder em http://localhost:8080 ..."
for i in $(seq 1 30); do
  if curl -s -o /dev/null -X POST http://localhost:8080/auth/login -H "Content-Type: application/json" -d '{}'; then
    echo "Backend no ar."
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "Backend não respondeu em 30s. Confira com: docker logs nomio_webserver"
    exit 1
  fi
  sleep 1
done

echo "==> Subindo frontend (Next.js dev server)..."
echo "    Assim que aparecer 'Ready', abra http://localhost:3000"
cd "$FRONTEND_DIR"
exec npm run dev
