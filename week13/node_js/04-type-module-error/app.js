// "type": "module" in package.json makes every .js file an ES module.
// require() does not exist there. Run this to see the error, then:
//   fix 1: delete the "type" line in package.json (back to CommonJS), or
//   fix 2: rewrite this file with import  (import fs from 'fs')
const fs = require('fs');
console.log(typeof fs.readFileSync);
