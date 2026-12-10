const path = require('path');

// Combine paths (cross-platform):
const full = path.join(__dirname, 'data', 'users.json');
console.log(full);
// Windows would print something like C:\project\data\users.json
console.log(path.win32.join('C:\\project', 'data', 'users.json'));

// Resolve an absolute path from the current folder:
console.log(path.resolve('data', 'file.txt'));

// Get parts of a path:
const p = '/home/user/notes.txt';
console.log(path.dirname(p));   // /home/user
console.log(path.basename(p));  // notes.txt
console.log(path.extname(p));   // .txt
console.log(path.basename(p, '.txt'));  // notes
