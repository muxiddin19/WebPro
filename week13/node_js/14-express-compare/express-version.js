// ...and with Express (npm install express)
const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/hello', (req, res) => res.json({ message: 'Hello' }));
app.post('/api/echo', (req, res) => res.json({ you_sent: req.body }));

app.listen(3000, () => console.log('express version on :3000'));
