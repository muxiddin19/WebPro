const express = require('express');
const cors = require('cors');
const app = express();

// Allow ALL origins (dev only):
app.use(cors());
app.use(express.json());

app.get('/api/data',  (req, res) => res.json({ message: 'readable from any website' }));
app.put('/api/data',  (req, res) => res.json({ updated: req.body }));
app.listen(3000, () => console.log('CORS: all origins'));
