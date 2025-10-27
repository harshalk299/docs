# TripMate API Reference

Base URL: `http://localhost:3000/api`

## Authentication

- POST `/auth/register`
  - Body: `{ "email": "user@example.com", "password": "secret" }`
  - 201: `{ "id": 1, "email": "user@example.com" }`

- POST `/auth/login`
  - Body: `{ "email": "user@example.com", "password": "secret" }`
  - 200: `{ "token": "<JWT>" }`

Use header: `Authorization: Bearer <JWT>` for protected endpoints.

## Trips

- GET `/trips`
  - 200: `{ "trips": [Trip] }`

- POST `/trips`
  - Body: `{ "title": "Paris 2025", "start_date": "2025-05-01", "end_date": "2025-05-10", "description": "Spring in Paris" }`
  - 201: Created trip object

- GET `/trips/{tripId}`
  - 200: `{ trip, hotels, tours, itinerary }`

- PUT `/trips/{tripId}`
  - Body: Partial trip fields
  - 200: Updated trip object

- DELETE `/trips/{tripId}`
  - 204

### Nested resources

- POST `/trips/{tripId}/hotels`
  - Body: `{ "name": "Hotel ABC", "check_in": "2025-05-01", "check_out": "2025-05-05", "address": "...", "notes": "..." }`
  - 201: Created hotel

- POST `/trips/{tripId}/tours`
  - Body: `{ "name": "Louvre Tour", "date": "2025-05-02", "operator": "X", "notes": "..." }`
  - 201: Created tour

- POST `/trips/{tripId}/itinerary`
  - Body: `{ "day": 1, "time": "09:00", "title": "Eiffel Tower", "details": "..." }`
  - 201: Created item

## AI Assistant

- POST `/ai/assistant`
  - Body: `{ "prompt": "Best neighborhoods to stay in Tokyo?" }`
  - 200: `{ "answer": "..." }`

## Docs

- Swagger UI: `/api/docs`

## Error format

```json
{ "error": "message" }
```

