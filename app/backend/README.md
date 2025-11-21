# Product API (backend)

API mínima que expõe um endpoint para listar produtos (mock).

Como executar:

```bash
# instalar dependências (não necessário para esta implementação sem dependências externas)
# npm install --prefix app/backend

# iniciar servidor usando o script npm
npm start --prefix app/backend

# ou diretamente com node
node app/backend/server.js
```

Endpoint:

- `GET /products` — retorna um array JSON com 10 produtos (cada produto tem `id`, `name` e `price`).

- `GET /health` or `GET /health-check` — endpoint de health-check. Retorna HTTP 200 com JSON:

```json
{ "status": "ok" }
```

Uso: probes de readiness/liveness e monitoramento rápido do serviço.

Como testar localmente:

1. Inicie o servidor (padrão porta `3000`):

```bash
# via npm
npm start --prefix app/backend

# ou diretamente
node app/backend/server.js
```

2. Execute o script de teste incluído (ou use curl diretamente):

```bash
# teste com script (por padrão usa porta 3000)
./app/backend/test_health.sh

# ou com curl
curl -i http://localhost:3000/health
```

O script `test_health.sh` retorna código 0 em sucesso e imprime o corpo da resposta.
