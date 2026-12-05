import { useState } from 'react';

// utils/api.js: reusable fetch wrapper
async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status}: ${body}`);
  }

  // 204 No Content (common for DELETE)
  if (res.status === 204) return null;

  return res.json();
}

export default function Demo() {
  const [out, setOut] = useState('Press a button.');
  const run = async (label, fn) => {
    setOut(label + ' ...');
    try { const r = await fn(); setOut(label + '\n=> ' + JSON.stringify(r, null, 2)); }
    catch (e) { setOut(label + '\nthrown: ' + e.message); }
  };
  return (
    <div>
      <button onClick={() => run('GET /api/posts', () => apiFetch('/api/posts'))}>GET list</button>
      <button onClick={() => run('GET /api/posts/1', () => apiFetch('/api/posts/1'))}>GET one</button>
      <button onClick={() => run('POST /api/posts', () => apiFetch('/api/posts', { method: 'POST', body: JSON.stringify({ title: 'Hello', body: 'World' }) }))}>POST</button>
      <button onClick={() => run('DELETE /api/posts/1 (204)', () => apiFetch('/api/posts/1', { method: 'DELETE' }))}>DELETE (204)</button>
      <button onClick={() => run('GET /api/missing (404)', () => apiFetch('/api/missing'))}>404</button>
      <button onClick={() => run('GET /api/crash (500)', () => apiFetch('/api/crash'))}>500</button>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{out}</pre>
    </div>
  );
}
