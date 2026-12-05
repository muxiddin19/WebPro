import { useState, useEffect } from 'react';

// Homework starter: GitHub-powered portfolio
// TODO 1: move useFetch into src/hooks/useFetch.js and use it instead of the effect below
// TODO 2: language filter (All | JavaScript | CSS | Python) with useState + .filter
// TODO 3: /projects/:name detail page with the last 3 commits (React Router)
// TODO 4: About page: fetch your profile (avatar, bio, followers)
const USERNAME = 'demo-student';   // <- put your own GitHub username here

export default function Starter() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=10`, { signal: ctrl.signal })
      .then(res => { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(data => { setRepos(data); setLoading(false); })
      .catch(err => { if (err.name !== 'AbortError') { setError(err.message); setLoading(false); } });
    return () => ctrl.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <ul>
      {repos.map(r => (
        <li key={r.id}>
          <b>{r.name}</b> ({r.language}) ★ {r.stargazers_count}
          <br /><small>{r.description}</small>
        </li>
      ))}
    </ul>
  );
}
