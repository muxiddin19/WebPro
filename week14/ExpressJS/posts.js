// routes/posts.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ posts: ['Hello Express', 'Routers keep things tidy'] }));
router.get('/:id', (req, res) => res.json({ post: req.params.id }));

module.exports = router;
