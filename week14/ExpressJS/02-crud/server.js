const express = require('express');
const app = express();
app.use(express.json());

let users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];

// GET all:
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET one:
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === +req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// POST create:
app.post('/api/users', (req, res) => {
  const user = { id: Date.now(), ...req.body };
  users.push(user);
  res.status(201).json(user);
});

// PUT replace:
app.put('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  users[idx] = { id: +req.params.id, ...req.body };
  res.json(users[idx]);
});

// PATCH partial update:
app.patch('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === +req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  Object.assign(user, req.body);
  res.json(user);
});

// DELETE:
app.delete('/api/users/:id', (req, res) => {
  users = users.filter(u => u.id !== +req.params.id);
  res.status(204).send();
});

app.listen(3000, () => console.log('API on http://localhost:3000'));
