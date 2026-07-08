// ============================================================
//  LAB: Basic Web Server in Node.js
//  File: server.js
//  Run:  node server.js
//  Open: http://localhost:3000
// ============================================================

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = 3000;

// ---------- helper: read a file and send it as response ----------
function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Page Not Found</h1>');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

// ---------- helper: collect POST body ----------
function getBody(req, callback) {
  let body = '';
  req.on('data', chunk => { body += chunk.toString(); });
  req.on('end', () => callback(body));
}

// ---------- main request handler ----------
const server = http.createServer((req, res) => {

  const url    = req.url;
  const method = req.method;

  console.log(`[${method}] ${url}`);      // log every request to terminal

  // ----- GET routes -----
  if (method === 'GET') {

    if (url === '/' || url === '/index.html') {
      serveFile(res, path.join(__dirname, 'public', 'index.html'), 'text/html');

    } else if (url === '/about') {
      serveFile(res, path.join(__dirname, 'public', 'about.html'), 'text/html');

    } else if (url === '/form') {
      serveFile(res, path.join(__dirname, 'public', 'form.html'), 'text/html');

    } else if (url === '/api/hello') {
      // simple JSON API endpoint
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Hello from the API!', time: new Date().toISOString() }));

    } else {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Not Found</h1><a href="/">Go Home</a>');
    }

  // ----- POST routes -----
  } else if (method === 'POST') {

    if (url === '/submit') {
      getBody(req, body => {
        // body arrives as "name=Alice&message=Hello"
        const params   = new URLSearchParams(body);
        const name     = params.get('name')    || 'Anonymous';
        const message  = params.get('message') || '(no message)';

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <html>
            <head><title>Submitted!</title></head>
            <body style="font-family:sans-serif; padding:30px">
              <h2>Form Received!</h2>
              <p><b>Name:</b> ${name}</p>
              <p><b>Message:</b> ${message}</p>
              <a href="/form">Go Back</a>
            </body>
          </html>
        `);
      });

    } else {
      res.writeHead(405, { 'Content-Type': 'text/plain' });
      res.end('Method Not Allowed');
    }

  } else {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed');
  }

});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop.');
});
