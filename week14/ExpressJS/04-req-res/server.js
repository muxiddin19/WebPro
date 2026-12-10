const express = require('express');
const app = express();
app.use(express.json());

// Look at everything the request object (req) carries:
app.all('/inspect/:id', (req, res) => {
  res.set('X-Demo', 'inspector');          // res.set: a response header
  res.json({
    method: req.method,
    url: req.url,
    path: req.path,
    params: req.params,
    query: req.query,
    body: req.body,
    host: req.get('host'),
    contentType: req.get('content-type'),
    ip: req.ip
  });
});

// The response object (res): different ways to answer
app.get('/html',     (req, res) => res.send('<h1>Hello</h1>'));          // text/html
app.get('/text',     (req, res) => res.type('text').send('plain text')); // text/plain
app.get('/go',       (req, res) => res.redirect('/inspect/1'));          // 302 + Location
app.get('/status/:code', (req, res) => res.sendStatus(+req.params.code)); // code + default text
app.get('/created',  (req, res) => res.status(201).set('Location', '/api/users/7').json({ id: 7 }));

// WARNING: this handler never ends the response, so the request hangs
app.get('/hang', (req, res) => {
  console.log('/hang received, but I never call res.send()...');
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));
