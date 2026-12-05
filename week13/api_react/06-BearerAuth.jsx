import { useState } from 'react';

async function apiFetch(url, options = {}) {
  const res = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  if (res.status === 204) return null;
  return res.json();
}

// Store token from login response: NEVER hardcode it
let authToken = null;
const setToken = (t) => { authToken = t; };
const getToken = ()  => authToken;

// Authenticated fetch: adds Authorization header
async function authFetch(url, options = {}) {
  const token = getToken();
  return apiFetch(url, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

export default function Demo() {
  const [out, setOut] = useState('Not logged in.');
  const [hasToken, setHasToken] = useState(false);
  const login = async () => {
    const r = await apiFetch('/api/login', { method: 'POST', body: JSON.stringify({ email: 'student@gachon.ac.kr', password: 'react1234' }) });
    setToken(r.token); setHasToken(true); setOut('Logged in. Token received: ' + r.token);
  };
  const logout = () => { setToken(null); setHasToken(false); setOut('Token cleared.'); };
  const me = async () => {
    try { setOut('GET /api/me => ' + JSON.stringify(await authFetch('/api/me'))); }
    catch (e) { setOut('GET /api/me failed: ' + e.message); }
  };
  return (
    <div>
      <button onClick={login}>1. Log in</button>
      <button onClick={me}>2. GET /api/me (protected)</button>
      <button onClick={logout}>Log out</button>
      <p>Token in memory: <code>{hasToken ? 'yes' : 'no'}</code></p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{out}</pre>
      <small>Without the token the server answers 401. A token compiled into the page (REACT_APP_ / VITE_ variables) would be visible to every visitor.</small>
    </div>
  );
}
