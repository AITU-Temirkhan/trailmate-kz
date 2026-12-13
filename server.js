// Assignment 1: server on built-in modules only (http, fs, path). No Express.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Route table: URL path -> HTML file in views/
const routes = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
};

// Reads a file and sends it with the given status and Content-Type.
// If the file cannot be read, responds with 500.
function sendFile(res, filePath, statusCode, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error('Read error:', err.message);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 Internal Server Error');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  // Log every request: method + URL
  console.log(`${req.method} ${req.url}`);

  // Ignore query string: "/about?x=1" -> "/about"
  const urlPath = req.url.split('?')[0];

  // Only GET is supported for pages
  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET' });
    res.end('405 Method Not Allowed');
    return;
  }

  // CSS file
  if (urlPath === '/style.css') {
    sendFile(res, path.join(__dirname, 'public', 'style.css'), 200, 'text/css; charset=utf-8');
    return;
  }

  // HTML pages
  const page = routes[urlPath];
  if (page) {
    sendFile(res, path.join(__dirname, 'views', page), 200, 'text/html; charset=utf-8');
  } else {
    sendFile(res, path.join(__dirname, 'views', '404.html'), 404, 'text/html; charset=utf-8');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
