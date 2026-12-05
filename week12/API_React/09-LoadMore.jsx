import { useState, useEffect } from 'react';

const RepoCard = ({ repo }) => <li><b>{repo.name}</b> <small>({repo.language})</small></li>;

// The version from the slide
function RepoList({ username }) {
  const [repos,   setRepos]   = useState([]);
  const [page,    setPage]    = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.github.com/users/${username}/repos`
        + `?sort=updated&per_page=6&page=${page}`)
      .then(r => r.json())
      .then(data => {
        setRepos(prev => [...prev, ...data]); // APPEND, do not replace
        setHasMore(data.length === 6);        // less than 6 = last page
        setLoading(false);
      });
  }, [username, page]);

  return (
    <div>
      <ul>{repos.map(r => <RepoCard key={r.id} repo={r} />)}</ul>
      <p>{repos.length} repos loaded (page {page})</p>
      {hasMore && (
        <button onClick={() => setPage(p => p + 1)} disabled={loading}>
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
      {!hasMore && <p>✓ No more pages.</p>}
    </div>
  );
}

// Safer: an "ignore" flag in the cleanup. In development, React Strict Mode runs
// effects twice on mount, so the slide version appends page 1 TWICE
// (duplicate items and "same key" warnings). The cleanup makes the first run harmless.
function RepoListSafe({ username }) {
  const [repos,   setRepos]   = useState([]);
  const [page,    setPage]    = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    fetch(`https://api.github.com/users/${username}/repos`
        + `?sort=updated&per_page=6&page=${page}`)
      .then(r => r.json())
      .then(data => {
        if (ignore) return;
        setRepos(prev => [...prev, ...data]);
        setHasMore(data.length === 6);
        setLoading(false);
      });
    return () => { ignore = true; };
  }, [username, page]);

  return (
    <div>
      <ul>{repos.map(r => <RepoCard key={r.id} repo={r} />)}</ul>
      <p>{repos.length} repos loaded (page {page})</p>
      {hasMore && (
        <button onClick={() => setPage(p => p + 1)} disabled={loading}>
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
      {!hasMore && <p>✓ No more pages.</p>}
    </div>
  );
}

export default function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: 16 }}>
      <div><h4>Slide version</h4><RepoList username="demo-student" /></div>
      <div><h4>With ignore flag</h4><RepoListSafe username="demo-student" /></div>
    </div>
  );
}
