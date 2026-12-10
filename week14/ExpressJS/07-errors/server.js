const express = require('express');
const app = express();

// A fake database call that always fails:
function fetchFromDB() {
  return Promise.reject(Object.assign(new Error('Database is unreachable'), { status: 503 }));
}

// Throw errors in route handlers:
app.get('/api/data', async (req, res, next) => {
  try {
    const data = await fetchFromDB();
    res.json(data);
  } catch (err) {
    next(err); // pass to error handler
  }
});

// A synchronous throw: Express catches it for you
app.get('/api/boom', (req, res) => {
  throw new Error('Something exploded');
});

// An async handler WITHOUT try/catch:
//   Express 5 forwards the rejection to the error handler (500)
//   Express 4 does not: the rejection is unhandled and Node crashes
app.get('/api/async-boom', async (req, res) => {
  throw new Error('async failure');
});

// 404 handler (put AFTER all routes):
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error-handling middleware (4 params: Express detects the 4th):
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal Server Error'
  });
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));
