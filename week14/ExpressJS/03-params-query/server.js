const express = require('express');
const app = express();

// Route parameter (:id comes from the URL path):
app.get('/api/products/:id', (req, res) => {
  const id = req.params.id;         // e.g. "42" (always a string)
  const numId = parseInt(id, 10);   // convert to number
  res.json({ id: numId });
});

// Multiple params:
app.get('/api/:category/:id', (req, res) => {
  const { category, id } = req.params;
  res.json({ category, id });
});

// Query string (?key=value&key2=value2):
app.get('/api/search', (req, res) => {
  const { q = '', page = 1, limit = 10 } = req.query;
  // GET /api/search?q=shoes&page=2&limit=5
  res.json({ query: q, page: +page, limit: +limit });
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));
