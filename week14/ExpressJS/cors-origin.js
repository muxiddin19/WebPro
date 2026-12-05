const express = require('express');
const cors = require('cors');
const app = express();

// Allow specific origin (production):
app.use(cors({
  origin: 'https://myapp.vercel.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

app.get('/api/data',  (req, res) => res.json({ message: 'only myapp.vercel.app may read this' }));
app.put('/api/data',  (req, res) => res.json({ updated: req.body }));
app.listen(3000, () => console.log('CORS: one origin'));
