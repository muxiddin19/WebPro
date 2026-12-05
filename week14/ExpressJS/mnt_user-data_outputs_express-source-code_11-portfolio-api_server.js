// Capstone starter: the backend for a portfolio site
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const projects = [
  { id: 1, title: 'Portfolio Site', tech: ['React', 'CSS'],      url: 'https://example.com/portfolio' },
  { id: 2, title: 'Weather App',    tech: ['React', 'API'],      url: 'https://example.com/weather' },
  { id: 3, title: 'Todo List',      tech: ['React', 'useState'], url: 'https://example.com/todo' },
  { id: 4, title: 'Chat UI',        tech: ['CSS'],               url: 'https://example.com/chat' }
];
const messages = [];

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// GET /api/projects?tech=React
app.get('/api/projects', (req, res) => {
  const { tech } = req.query;
  const list = tech ? projects.filter(p => p.tech.includes(tech)) : projects;
  res.json({ data: list, total: list.length });
});

app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === +req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

// Contact form: validate, then store
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  const errors = {};
  if (!name) errors.name = 'Name is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) errors.email = 'A valid email is required';
  if (!message || message.length < 10) errors.message = 'At least 10 characters';
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  const entry = { id: messages.length + 1, name, email, message, receivedAt: new Date().toISOString() };
  messages.push(entry);
  res.status(201).json(entry);
});

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(process.env.PORT || 3000, () => console.log('Portfolio API on port 3000'));
