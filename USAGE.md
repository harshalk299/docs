Setup and Usage
===============

Prerequisites
-------------
- Node.js 18+

Install
-------
- npm install

Environment
-----------
Create `.env` in project root:

```
PORT=3000
JWT_SECRET=change-me
OPENAI_API_KEY=sk-...
CLIENT_ORIGIN=*
```

Run
---
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm start`

Interact
--------
- Health: GET http://localhost:3000/health
- Docs:   GET http://localhost:3000/api/docs

Auth Flow
---------
1) Register: POST /api/auth/register
2) Login: POST /api/auth/login -> get `token`
3) Use header `Authorization: Bearer <token>` for all trip and AI endpoints

Common cURL examples
--------------------
Register:
```
curl -sX POST http://localhost:3000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com","password":"secret"}'
```

Login:
```
curl -sX POST http://localhost:3000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com","password":"secret"}'
```

Create trip:
```
curl -sX POST http://localhost:3000/api/trips \
  -H 'Authorization: Bearer TOKEN' -H 'Content-Type: application/json' \
  -d '{"title":"Paris 2025","start_date":"2025-05-01","end_date":"2025-05-10","description":"Spring in Paris"}'
```

Ask AI:
```
curl -sX POST http://localhost:3000/api/ai/assistant \
  -H 'Authorization: Bearer TOKEN' -H 'Content-Type: application/json' \
  -d '{"prompt":"Best neighborhoods to stay in Tokyo?"}'
```

