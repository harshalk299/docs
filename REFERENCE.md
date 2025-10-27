TripMate Code Reference
=======================

Modules and Exports
-------------------

- `src/config/env.ts`
  - `env`: configuration object `{ port, jwtSecret, openAiApiKey, nodeEnv, clientOrigin }`
  - `isProduction`: boolean

- `src/middleware/auth.ts`
  - `authMiddleware(req, res, next)`: Express middleware verifying `Authorization: Bearer <JWT>`
  - `signJwt({ id, email })`: returns JWT string
  - `AuthenticatedRequest`: Express `Request` type augmented with `user`

- `src/utils/password.ts`
  - `hashPassword(plain)`: Promise<string>
  - `verifyPassword(plain, hash)`: Promise<boolean>

- `src/db/conn.ts`
  - `db`: better-sqlite3 database instance with migrations executed on startup

- `src/controllers/authController.ts`
  - `register(req, res)`: create user, returns `{ id, email }`
  - `login(req, res)`: verify credentials, returns `{ token }`

- `src/controllers/tripsController.ts`
  - `listTrips(req, res)`: list current user's trips
  - `createTrip(req, res)`: create trip `{ title, start_date?, end_date?, description? }`
  - `getTrip(req, res)`: get one trip with related `hotels`, `tours`, `itinerary`
  - `updateTrip(req, res)`: update trip fields
  - `deleteTrip(req, res)`: remove trip (cascade deletes children)
  - `addHotel(req, res)`: add hotel to trip
  - `addTour(req, res)`: add tour to trip
  - `addItineraryItem(req, res)`: add itinerary item to trip

- `src/services/openaiService.ts`
  - `openai`: OpenAI client instance
  - `askTravelAssistant(prompt)`: Promise<string> — calls OpenAI with TripMate system prompt

- `src/controllers/aiController.ts`
  - `askAi(req, res)`: returns `{ answer }` from `askTravelAssistant`

- `src/openapi/swagger.ts`
  - `openApiSpec`: OpenAPI 3.0 document served at `/api/docs` and `/api/openapi.json`

Routes
------
- `src/routes/auth.ts`: `/api/auth` — `POST /register`, `POST /login`
- `src/routes/trips.ts`: `/api/trips` — CRUD and nested create endpoints
- `src/routes/ai.ts`: `/api/ai` — `POST /assistant`
- `src/routes/index.ts`: router aggregator, docs endpoints

Server
------
- `src/server.ts`: Express app bootstrap (helmet, cors, morgan, json, routes, error handler)

Notes
-----
- All protected routes require JWT via `Authorization` header
- See `API.md` for request/response contracts and examples

