# Week 15 Monday: Express.js, source code

Every folder is a complete example from the slides. To run one on your computer:

    cd 02-crud
    npm init -y
    npm install express        # installs Express 5 (the current default)
    node server.js

Examples that use `cors` or `dotenv` need `npm install cors dotenv` as well.
Test with curl, Thunder Client (VS Code) or Postman.

| Folder | Topic |
|---|---|
| 01-hello | Hello Express, res.send, res.json |
| 02-crud | GET, POST, PUT, PATCH, DELETE for /api/users |
| 03-params-query | route parameters and query strings |
| 04-req-res | everything on req, and the ways to answer with res |
| 05-middleware | logger, requireAuth, next(), order |
| 06-router | express.Router in separate files |
| 07-errors | error middleware, 404 handler, async errors |
| 08-express4-vs-5 | what changed between 4 and 5 |
| 09-cors | cors() and manual headers, preflight |
| 10-mini-api | the full mini REST server with dotenv |
| 11-portfolio-api | capstone backend starter |
