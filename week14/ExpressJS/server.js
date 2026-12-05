const express = require('express');
const app = express();

// Built-in middleware: parse JSON bodies
app.use(express.json());

// Route: GET /
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// Route: GET /api/status
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Start server:
app.listen(3000, () => {
  console.log('Server on http://localhost:3000');
});
