Architecture Overview
=====================

Stack
-----
- Express (HTTP server)
- better-sqlite3 (embedded DB)
- JWT (auth)
- OpenAI (AI assistant)
- Swagger UI (OpenAPI docs)

Structure
---------
- `src/server.ts` bootstraps middleware, routes, error handling
- `src/routes/*` defines route modules (`auth`, `trips`, `ai`)
- `src/controllers/*` contains handlers with request/response orchestration
- `src/db/conn.ts` sets up SQLite and runs `migrations.sql`
- `src/middleware/auth.ts` JWT verification and token signing
- `src/services/openaiService.ts` wraps OpenAI client
- `src/openapi/swagger.ts` OpenAPI document served at `/api/docs`

Data Model
----------
- `users(id, email, password_hash)`
- `trips(id, user_id, title, start_date, end_date, description)`
- `hotels(id, trip_id, name, check_in, check_out, address, notes)`
- `tours(id, trip_id, name, date, operator, notes)`
- `itinerary_items(id, trip_id, day, time, title, details)`

Security
--------
- All trip and AI endpoints require `Authorization: Bearer <JWT>`
- Passwords stored as bcrypt hashes

Error Handling
--------------
- Unified JSON error response `{ error: string }`
- 401 for auth errors, 404 for missing resources, 400 for validation

