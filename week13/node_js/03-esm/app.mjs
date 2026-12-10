// app.mjs: importing
import greet, { add, PI } from './math.mjs';
import fs from 'fs';

console.log(add(1, 2));   // 3
console.log(PI);          // 3.14159
console.log(greet('Kim'));
console.log('fs is available:', typeof fs.readFileSync);
