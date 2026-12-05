import { useState, useEffect } from 'react';

// hooks/useFetch.js: extract fetch logic into a reusable hook
function useFetch(url) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: ctrl.signal })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d  => { setData(d);           setLoading(false); })
      .catch(e => {
        if (e.name !== 'AbortError') { setError(e.message); setLoading(false); }
      });

    return () => ctrl.abort();
  }, [url]);

  return { data, loading, error };
}

// Usage: same logic, one line in every component
function UserProfile({ username }) {
  const { data: user, loading, error } =
    useFetch(`https://api.github.com/users/${username}`);

  if (loading) return <p>⏳ Loading...</p>;
  if (error)   return <p style={{ color: 'crimson' }}>⚠ Error {error}</p>;
  return <p><b>{user.name}</b> (@{user.login}) · {user.followers} followers · {user.public_repos} repos<br /><small>{user.bio}</small></p>;
}

export default function Demo() {
  const [name, setName] = useState('demo-student');
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />{' '}
      {['demo-student', 'react-learner', 'nobody-here'].map(n => <button key={n} onClick={() => setName(n)}>{n}</button>)}
      <UserProfile username={name} />
      <small>Type quickly: the cleanup aborts the previous request (see the Network log).</small>
    </div>
  );
}
