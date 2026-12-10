const express = require('express');
const app = express();
app.use(express.json());

// 1. A body that is not JSON.
//    Express 4: req.body is {}        Express 5: req.body is undefined
app.post('/echo', (req, res) => {
  res.json({ bodyType: typeof req.body, body: req.body ?? null });
});

// 2. Destructuring a missing body: a classic crash
//    Express 5 + no JSON body -> TypeError -> 500
app.post('/register', (req, res) => {
  const { name } = req.body;
  res.status(201).json({ name });
});

// 3. async handler without try/catch
//    Express 5 -> 500 from the error handler    Express 4 -> the process crashes
app.get('/async-error', async (req, res) => {
  throw new Error('async failure');
});

// 4. Query strings: ?user[name]=kim
//    Express 4 parses nested objects (qs)   Express 5 keeps the key as text
app.get('/query', (req, res) => res.json(req.query));

app.use((err, req, res, next) => res.status(500).json({ error: err.message }));

app.listen(3000, () => console.log('Server on http://localhost:3000'));
