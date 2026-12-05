import { useState, useEffect } from 'react';
import { MemoryRouter, Routes, Route, NavLink, Link, Outlet, useParams, useNavigate } from 'react-router-dom';

const USERNAME = 'demo-student';

// hooks/useFetch.js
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

function Layout() {
  const st = ({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' });
  return (
    <div>
      <nav style={{ display: 'flex', gap: 12 }}>
        <NavLink to="/" end style={st}>About</NavLink>
        <NavLink to="/projects" style={st}>Projects</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

// About: GitHub profile
function About() {
  const { data: u, loading, error } = useFetch(`https://api.github.com/users/${USERNAME}`);
  if (loading) return <p>⏳ Loading profile...</p>;
  if (error) return <p>Could not load profile ({error}).</p>;
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <img src={u.avatar_url} alt="" width="64" height="64" style={{ borderRadius: 12 }} />
      <div><h3 style={{ margin: 0 }}>{u.name}</h3><div>{u.bio}</div>
        <small>{u.followers} followers · {u.public_repos} public repos</small></div>
    </div>
  );
}

// Projects: list + language filter
function Projects() {
  const { data: repos, loading, error } =
    useFetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=10`);
  const [lang, setLang] = useState('All');
  if (loading) return <p>⏳ Loading projects...</p>;
  if (error) return <p>Could not load projects ({error}).</p>;

  const languages = ['All', ...new Set(repos.map(r => r.language).filter(Boolean))];
  const shown = repos.filter(r => lang === 'All' || r.language === lang);
  return (
    <div>
      <p>{languages.map(l => <button key={l} onClick={() => setLang(l)} style={{ fontWeight: l === lang ? 'bold' : 'normal' }}>{l}</button>)}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
        {shown.map(r => (
          <Link key={r.id} to={`/projects/${r.name}`} style={{ border: '1px solid #8886', borderRadius: 8, padding: 8, textDecoration: 'none', color: 'inherit' }}>
            <b>{r.name}</b><br /><small>{r.description}</small><br />
            <span style={{ background: '#2f5d8a', color: '#fff', borderRadius: 6, padding: '0 6px', fontSize: 12 }}>{r.language}</span>{' '}
            <small>★ {r.stargazers_count} · ⑂ {r.forks_count}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

// /projects/:name detail: repo + last 5 commits
function ProjectDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { data: repo, loading, error } = useFetch(`https://api.github.com/repos/${USERNAME}/${name}`);
  const { data: commits } = useFetch(`https://api.github.com/repos/${USERNAME}/${name}/commits?per_page=5`);
  if (loading) return <p>⏳ Loading...</p>;
  if (error) return <p>Project not found. <button onClick={() => navigate(-1)}>Back</button></p>;
  return (
    <article>
      <h3>{repo.name}</h3><p>{repo.description}</p>
      <p>★ {repo.stargazers_count} · ⑂ {repo.forks_count} · <a href={repo.html_url} onClick={e => e.preventDefault()}>{repo.html_url}</a></p>
      <h4>Last 5 commits</h4>
      {commits?.map(c => <div key={c.sha}><code>{c.sha.slice(0, 7)}</code> {c.commit.message}</div>)}
      <button onClick={() => navigate(-1)}>← Back</button>
    </article>
  );
}

export default function PortfolioApp() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}
