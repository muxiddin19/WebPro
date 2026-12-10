const express = require('express');
const app = express();

// Logger middleware:
function logger(req, res, next) {
  const start = Date.now();
  console.log(`${req.method} ${req.url}`);
  res.on('finish', () => {
    console.log(`-> ${res.statusCode} [${Date.now() - start}ms]`);
  });
  next(); // MUST call next() or the request hangs
}
app.use(logger);

// Auth middleware (protect routes):
function requireAuth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  // verify token here...  (this demo only checks that a header exists)
  next();
}

app.get('/api/public', (req, res) => res.json({ message: 'anyone can read this' }));

// Apply to a specific route:
app.get('/api/profile', requireAuth, (req, res) => {
  res.json({ user: 'Alice' });
});

// A middleware that forgets next(): the request hangs.
app.get('/api/broken', (req, res, next) => {
  console.log('middleware ran, but forgot to call next()');
}, (req, res) => res.send('you will never see this'));

// ORDER MATTERS: registered AFTER the routes, so it only sees
// requests that no route answered (try /nothing-here).
app.use(function lateMiddleware(req, res, next) {
  console.log('lateMiddleware saw', req.url);
  next();
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));
