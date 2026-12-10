// node errors.js 1 | 2 | 3 | 4
const fs = require('fs');
const fsp = fs.promises;

async function safeRead(file) {
  try {
    return await fsp.readFile(file, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') return ''; // file not found
    throw err; // re-throw unexpected errors
  }
}

const demo = process.argv[2] || '1';

if (demo === '1') {            // synchronous try/catch
  try {
    const data = fs.readFileSync('missing.txt', 'utf8');
  } catch (err) {
    console.error('Read failed:', err.message);
    console.log('error code:', err.code);
  }
}

if (demo === '2') {            // async/await with a handled ENOENT
  safeRead('missing.txt').then(text => console.log('safeRead returned:', JSON.stringify(text)));
}

if (demo === '3') {            // NO catch: an unhandled rejection crashes Node
  console.log('About to cause an unhandled rejection...');
  fsp.readFile('missing.txt', 'utf8');
}

if (demo === '4') {            // the global safety net (last resort)
  process.on('unhandledRejection', err => console.error('Safety net caught:', err.message));
  fsp.readFile('missing.txt', 'utf8');
}
