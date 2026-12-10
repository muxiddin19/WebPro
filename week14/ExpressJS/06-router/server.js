const express = require('express');
const app = express();
app.use(express.json());

const usersRouter = require('./routes/users');
const postsRouter = require('./routes/posts');

app.use('/api/users', usersRouter);
app.use('/api/posts', postsRouter);

// Now:
// GET /api/users       -> router.get('/')
// POST /api/users      -> router.post('/')
// GET /api/users/42    -> router.get('/:id')

app.listen(3000, () => console.log('Server on http://localhost:3000'));
