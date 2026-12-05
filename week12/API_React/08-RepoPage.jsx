import { useState, useEffect } from 'react';
import { MemoryRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setLoading(true); setError(null);
    fetch(url, { signal: ctrl.signal })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { if (e.name !== 'AbortError') { setError(e.message); setLoading(false); } });
    return () => ctrl.abort();
  }, [url]);
  return { data, loading, error };
}

// Route: /repos/:owner/:name
function RepoPage() {
  const { owner, name } = useParams();

  const { data: repo, loading, error } =
    useFetch(`https://api.github.com/repos/${owner}/${name}`);

  const { data: commits } =
    useFetch(`https://api.github.com/repos/${owner}/${name}/commits?per_page=5`);

  if (loading) return <p>⏳ Loading...</p>;
  if (error)   return <p>Not found (error {error}). <Link to="/">Back</Link></p>;

  return (
    <article>
      <h3>{repo.full_name}</h3>
      <p>{repo.description}</p>
      <p>Stars: {repo.stargazers_count}  Forks: {repo.forks_count}</p>

      <h4>Recent Commits</h4>
      {commits?.map(c => (
        <div key={c.sha}>
          <code>{c.sha.slice(0, 7)}</code>  {c.commit.message}
        </div>
      ))}
      <p><Link to="/">← all repos</Link></p>
    </article>
  );
}

function Home() {
  const { data, loading } = useFetch('https://api.github.com/users/demo-student/repos?per_page=5');
  if (loading) return <p>⏳ Loading repos...</p>;
  return <ul>{data.map(r => <li key={r.id}><Link to={`/repos/demo-student/${r.name}`}>{r.name}</Link></li>)}
    <li><Link to="/repos/demo-student/does-not-exist">a repo that does not exist</Link></li></ul>;
}

export default function Demo() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/repos/:owner/:name" element={<RepoPage />} />
      </Routes>
    </MemoryRouter>
  );
}
