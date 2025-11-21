const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const productsPath = path.join(__dirname, 'products.json');

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(payload));
};

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/products') {
    fs.readFile(productsPath, 'utf8', (err, data) => {
      if (err) {
        sendJson(res, 500, { error: 'Failed to read products' });
        return;
      }
      try {
        const products = JSON.parse(data);
        sendJson(res, 200, products);
      } catch (e) {
        sendJson(res, 500, { error: 'Invalid products data' });
      }
    });
    return;
  }

  // health-check endpoint
  if (req.method === 'GET' && (req.url === '/health' || req.url === '/health-check')) {
    sendJson(res, 200, { status: 'ok' });
    return;
  }

  // rota não encontrada
  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Product API listening on port ${PORT}`);
});
