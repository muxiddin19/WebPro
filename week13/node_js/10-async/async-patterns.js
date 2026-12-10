const fs = require('fs');
const fsp = fs.promises;
const t0 = Date.now();
const ms = () => (Date.now() - t0) + ' ms';

// 1. Callbacks (old style: leads to callback hell)
fs.readFile('a.txt', 'utf8', (err, a) => {
  fs.readFile('b.txt', 'utf8', (err2, b) => {
    console.log('1. callbacks  ->', (a + b).replace(/\n/g, ' '), ms());

    // 2. Promises
    fsp.readFile('a.txt', 'utf8')
      .then(() => fsp.readFile('b.txt', 'utf8'))
      .then(data2 => {
        console.log('2. promises   ->', data2.trim(), ms());
        readBoth().then(() => readParallel());
      })
      .catch(err => console.error(err));
  });
});

// 3. Async/Await (best): one after the other
async function readBoth() {
  const a = await fsp.readFile('a.txt', 'utf8');
  const b = await fsp.readFile('b.txt', 'utf8');
  console.log('3. async/await ->', (a + b).replace(/\n/g, ' '), ms());
}

// 4. Parallel: start both at once, wait for both
async function readParallel() {
  const [a, b] = await Promise.all([
    fsp.readFile('a.txt', 'utf8'),
    fsp.readFile('b.txt', 'utf8')
  ]);
  console.log('4. Promise.all ->', (a + b).replace(/\n/g, ' '), ms(), '(both reads overlapped)');
}
