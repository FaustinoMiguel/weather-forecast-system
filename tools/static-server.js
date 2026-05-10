const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', 'dist', 'weather-forecast-system', 'browser');
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.ico': 'image/x-icon',
};

http
  .createServer((request, response) => {
    const requestPath = request.url === '/' ? 'index.html' : decodeURIComponent(request.url.slice(1));
    const filePath = path.resolve(root, requestPath);

    if (!filePath.startsWith(root)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        fs.readFile(path.join(root, 'index.html'), (fallbackError, fallback) => {
          response.writeHead(fallbackError ? 404 : 200, { 'Content-Type': 'text/html' });
          response.end(fallbackError ? 'Not found' : fallback);
        });
        return;
      }

      response.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'application/octet-stream' });
      response.end(data);
    });
  })
  .listen(4200, '127.0.0.1');

