import { useState } from 'react';

// GitHub allows only 60 unauthenticated requests per hour per IP.
// This simulator allows 5 so you can see what happens.
async function getJson(url) {
  const res = await fetch(url);
  const remaining = res.headers.get('x-ratelimit-remaining');
  if (res.status === 403 || res.status === 429) {
    const reset = res.headers.get('x-ratelimit-reset');
    const when = new Date(reset * 1000).toLocaleTimeString();
    throw new Error(`Rate limit reached. Try again after ${when}.`);
  }
  if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
  return { data: await res.json(), remaining };
}

export default function RateLimit() {
  const [log, setLog] = useState([]);
  const call = async () => {
    try {
      const { data, remaining } = await getJson('https://api.github.com/rate-limited/users/demo-student');
      setLog(l => [`✓ ${data.login}   (requests left: ${remaining})`, ...l]);
    } catch (e) { setLog(l => ['✗ ' + e.message, ...l]); }
  };
  return (
    <div>
      <button onClick={call}>Call the API</button>
      <ul>{log.map((l, i) => <li key={i}>{l}</li>)}</ul>
      <small>Real fix: cache results, fetch less often, or authenticate (a higher limit).</small>
    </div>
  );
}
