import { useState, useEffect } from 'react';

const Spinner = () => <p>⏳ Loading...</p>;
const ErrorMessage = ({ message }) => <p style={{ color: 'crimson' }}>⚠ {message}</p>;
const RepoGrid = ({ repos }) => (
  <ul>{repos.map(r => <li key={r.id}><b>{r.name}</b> · {r.language} · ★ {r.stargazers_count}</li>)}</ul>
);

function ProjectList({ username }) {
  const [repos,   setRepos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);  // reset before each fetch

    fetch(`https://api.github.com/users/${username}/repos`,
          { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then(data => { setRepos(data); setLoading(false); })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message); setLoading(false);
        }
      });

    return () => controller.abort();  // cleanup
  }, [username]);

  if (loading) return <Spinner />;
  if (error)   return <ErrorMessage message={error} />;
  return <RepoGrid repos={repos} />;
}

export default function Demo() {
  const [name, setName] = useState('demo-student');
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />{' '}
      {['demo-student', 'react-learner', 'nobody-here'].map(n => <button key={n} onClick={() => setName(n)}>{n}</button>)}
      <ProjectList username={name} />
    </div>
  );
}
