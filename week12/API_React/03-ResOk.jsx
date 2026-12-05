import { useState } from 'react';

const URL404 = 'https://api.github.com/users/nobody-here';

export default function ResOk() {
  const [bad, setBad] = useState('');
  const [good, setGood] = useState('');

  // WRONG: no res.ok check. A 404 does NOT throw: we happily store the error body.
  const runBad = () => {
    setBad('loading...');
    fetch(URL404).then(r => r.json()).then(data => setBad('rendered: ' + JSON.stringify(data)))
      .catch(e => setBad('caught: ' + e.message));
  };

  // CORRECT: check res.ok and throw
  const runGood = () => {
    setGood('loading...');
    fetch(URL404)
      .then(res => { if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`); return res.json(); })
      .then(data => setGood('rendered: ' + JSON.stringify(data)))
      .catch(e => setGood('caught: ' + e.message));
  };

  return (
    <div>
      <p><button onClick={runBad}>Without res.ok</button> <code>{bad}</code></p>
      <p><button onClick={runGood}>With res.ok</button> <code>{good}</code></p>
      <small>Both requests got HTTP 404. Only the second one noticed.</small>
    </div>
  );
}
