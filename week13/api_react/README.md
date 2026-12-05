# Week 14 Monday: API Integration with React, source code

Each file is a React component from the slides. Copy it into a Vite project
(`npm create vite@latest my-app -- --template react`) and import it.
Files that use React Router need `npm install react-router-dom`.

The live demo page runs them against a simulated API (no internet needed). In a real
project the same code calls the real GitHub API and jsonplaceholder.

| File | Topic |
|---|---|
| 01-CrudPlayground.jsx | GET / POST / PATCH / DELETE with fetch |
| 02-ProjectList.jsx | three-state fetch pattern with AbortController |
| 03-ResOk.jsx | why res.ok matters |
| 04-ApiFetch.jsx | reusable fetch wrapper (204 handling) |
| 05-RateLimit.jsx | handling 403/429 rate limits |
| 06-BearerAuth.jsx | login + Authorization: Bearer |
| 07-UseFetch.jsx | the custom useFetch hook |
| 08-RepoPage.jsx | useParams + useFetch |
| 09-LoadMore.jsx | pagination: load more |
| 10-CorsDemo.jsx | CORS from the browser's point of view |
| 11-PortfolioChallenge.jsx | challenge solution: GitHub-powered portfolio |
| 12-PortfolioStarter.jsx | homework starter |

Secrets: never put a real token in a React app. Anything in your front-end bundle
(including REACT_APP_ / VITE_ environment variables) is visible to every visitor.
