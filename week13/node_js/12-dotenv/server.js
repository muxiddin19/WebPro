// Load at the very top:  (npm install dotenv)
require('dotenv').config();

// Now use process.env:
const port = process.env.PORT || 3000;
const db   = process.env.DB_URL;

console.log('port:', port);
console.log('db:  ', db);
console.log('secret is set:', Boolean(process.env.SECRET_KEY));
console.log('missing var:', process.env.NOT_DEFINED);   // undefined
