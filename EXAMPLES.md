Examples
========

Create a trip then add hotel, tour, and itinerary items.

1) Register and Login
```
TOKEN=$(curl -sX POST http://localhost:3000/api/auth/login -H 'Content-Type: application/json' -d '{"email":"user@example.com","password":"secret"}' | jq -r .token)
```

2) Create Trip
```
TRIP_ID=$(curl -sS -X POST http://localhost:3000/api/trips \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"title":"Paris 2025","start_date":"2025-05-01","end_date":"2025-05-10"}' | jq -r .id)
```

3) Add Hotel
```
curl -sS -X POST http://localhost:3000/api/trips/$TRIP_ID/hotels \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"Hotel ABC","check_in":"2025-05-01","check_out":"2025-05-05"}'
```

4) Add Tour
```
curl -sS -X POST http://localhost:3000/api/trips/$TRIP_ID/tours \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"Louvre Tour","date":"2025-05-02"}'
```

5) Add Itinerary Item
```
curl -sS -X POST http://localhost:3000/api/trips/$TRIP_ID/itinerary \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"day":1,"time":"09:00","title":"Eiffel Tower"}'
```

6) Ask AI
```
curl -sS -X POST http://localhost:3000/api/ai/assistant \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"prompt":"3-day Tokyo itinerary in November"}'
```

