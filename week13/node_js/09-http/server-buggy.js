const http = require('http');

// BUG: writeHead(200) is called for EVERY request, including unknown URLs.
// The 404 branch calls writeHead a second time and Node throws
// ERR_HTTP_HEADERS_SENT. The error is uncaught, so the whole server crashes.
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  if (req.url === '/' && req.method === 'GET') {
    res.end('Welcome to Node.js!');
  } else if (req.url === '/about') {
    res.end('About page');
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
