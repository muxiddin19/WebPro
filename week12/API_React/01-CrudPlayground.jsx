import { useState } from 'react';

const BASE = 'https://jsonplaceholder.typicode.com';

// GET: read one post
const getPost = (id) =>
  fetch(`${BASE}/posts/${id}`).then(r => r.json());

// POST: create a new post
const createPost = (post) =>
  fetch(`${BASE}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post)
  }).then(r => r.json());

// PATCH: update specific fields
const updatePost = (id, changes) =>
  fetch(`${BASE}/posts/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes)
  }).then(r => r.json());

// DELETE
const deletePost = (id) =>
  fetch(`${BASE}/posts/${id}`, { method: 'DELETE' });

export default function CrudPlayground() {
  const [out, setOut] = useState('Press a button.');
  const show = (label, p) => {
    setOut(label + ' ...');
    p.then(r => setOut(label + '\n' + (r instanceof Response ? `status ${r.status}` : JSON.stringify(r, null, 2))));
  };
  return (
    <div>
      <button onClick={() => show('GET /posts/1', getPost(1))}>GET one</button>
      <button onClick={() => show('POST /posts', createPost({ title: 'Hello', body: 'World', userId: 1 }))}>POST create</button>
      <button onClick={() => show('PATCH /posts/1', updatePost(1, { title: 'Changed title' }))}>PATCH update</button>
      <button onClick={() => show('DELETE /posts/1', deletePost(1))}>DELETE</button>
      <button onClick={() => show('GET /posts/101 (was it saved?)', getPost(101))}>GET /posts/101</button>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{out}</pre>
      <small>jsonplaceholder is a FAKE API: it accepts your POST and returns an id (101), but nothing is really saved.</small>
    </div>
  );
}
