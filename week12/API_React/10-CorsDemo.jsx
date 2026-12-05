import { useState } from 'react';

// Browsers enforce CORS. The server must send Access-Control-Allow-Origin.
async function tryFetch(url) {
  try {
    const res = await fetch(url);
    return `✓ ${res.status}: the server allowed this origin (Access-Control-Allow-Origin present)`;
  } catch (err) {
    // A blocked request rejects with a generic TypeError, with no details for security reasons
    return `✗ ${err.name}: ${err.message}  (open the Network log: the browser console explains the CORS block)`;
  }
}

export default function CorsDemo() {
  const [out, setOut] = useState('');
  const go = async (url) => { setOut('requesting...'); setOut(await tryFetch(url)); };
  return (
    <div>
      <button onClick={() => go('https://api.github.com/users/demo-student')}>GitHub API (allows any origin)</button>
      <button onClick={() => go('https://api.no-cors-example.com/data')}>An API without CORS headers</button>
      <p><code>{out}</code></p>
      <small>You cannot fix CORS in React. The server must allow your origin, or you call it through your own backend proxy (Express, next week).</small>
    </div>
  );
}
