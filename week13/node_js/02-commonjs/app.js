// app.js: importing
const { add, multiply } = require('./math');
console.log(add(3, 4));       // 7
console.log(multiply(3, 4));  // 12

const path = require('path');
console.log(path.join(__dirname, 'data', 'users.json'));
