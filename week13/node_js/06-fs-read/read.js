const fs = require('fs');

// Synchronous (blocks everything: avoid in production)
const data = fs.readFileSync('notes.txt', 'utf8');
console.log('1. sync:', data.split('\n')[0]);

// Asynchronous with callbacks
fs.readFile('notes.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log('async callback:', data.split('\n')[0]);
});

// Promise-based (modern: use this)
const { promises: fsp } = require('fs');
async function read() {
  const data = await fsp.readFile('notes.txt', 'utf8');
  console.log('async promise: ', data.split('\n')[0]);
}
read();

console.log('2. this line runs BEFORE the async reads finish (their order may vary)');
