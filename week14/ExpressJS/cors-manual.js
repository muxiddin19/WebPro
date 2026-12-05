const express = require('express');
const app = express();

// Or set headers manually (incomplete: no preflight handling!):
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
app.use(express.json());

app.get('/api/data',  (req, res) => res.json({ message: 'simple GET works' }));
app.put('/api/data',  (req, res) => res.json({ updated: req.body }));
app.listen(3000, () => console.log('CORS: manual headers'));
