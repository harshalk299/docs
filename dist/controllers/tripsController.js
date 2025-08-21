import { Response } from 'express';
import { db } from '../db/conn.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
export function listTrips(req, res) {
    const trips = db.prepare('SELECT * FROM trips WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json({ trips });
}
export function createTrip(req, res) {
    const { title, start_date, end_date, description } = req.body;
    if (!title)
        return res.status(400).json({ error: 'title required' });
    const result = db
        .prepare('INSERT INTO trips (user_id, title, start_date, end_date, description) VALUES (?, ?, ?, ?, ?)')
        .run(req.user.id, title, start_date || null, end_date || null, description || null);
    res.status(201).json({ id: result.lastInsertRowid, title, start_date, end_date, description });
}
export function getTrip(req, res) {
    const tripId = Number(req.params.tripId);
    const trip = db.prepare('SELECT * FROM trips WHERE id = ? AND user_id = ?').get(tripId, req.user.id);
    if (!trip)
        return res.status(404).json({ error: 'Trip not found' });
    const hotels = db.prepare('SELECT * FROM hotels WHERE trip_id = ?').all(tripId);
    const tours = db.prepare('SELECT * FROM tours WHERE trip_id = ?').all(tripId);
    const itinerary = db.prepare('SELECT * FROM itinerary_items WHERE trip_id = ? ORDER BY day, time').all(tripId);
    res.json({ trip, hotels, tours, itinerary });
}
export function updateTrip(req, res) {
    const tripId = Number(req.params.tripId);
    const { title, start_date, end_date, description } = req.body;
    const existing = db.prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?').get(tripId, req.user.id);
    if (!existing)
        return res.status(404).json({ error: 'Trip not found' });
    db.prepare('UPDATE trips SET title = ?, start_date = ?, end_date = ?, description = ? WHERE id = ?')
        .run(title, start_date || null, end_date || null, description || null, tripId);
    res.json({ id: tripId, title, start_date, end_date, description });
}
export function deleteTrip(req, res) {
    const tripId = Number(req.params.tripId);
    const existing = db.prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?').get(tripId, req.user.id);
    if (!existing)
        return res.status(404).json({ error: 'Trip not found' });
    db.prepare('DELETE FROM trips WHERE id = ?').run(tripId);
    res.status(204).send();
}
export function addHotel(req, res) {
    const tripId = Number(req.params.tripId);
    const { name, check_in, check_out, address, notes } = req.body;
    if (!name)
        return res.status(400).json({ error: 'name required' });
    const existing = db.prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?').get(tripId, req.user.id);
    if (!existing)
        return res.status(404).json({ error: 'Trip not found' });
    const result = db
        .prepare('INSERT INTO hotels (trip_id, name, check_in, check_out, address, notes) VALUES (?, ?, ?, ?, ?, ?)')
        .run(tripId, name, check_in || null, check_out || null, address || null, notes || null);
    res.status(201).json({ id: result.lastInsertRowid, name, check_in, check_out, address, notes });
}
export function addTour(req, res) {
    const tripId = Number(req.params.tripId);
    const { name, date, operator, notes } = req.body;
    if (!name)
        return res.status(400).json({ error: 'name required' });
    const existing = db.prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?').get(tripId, req.user.id);
    if (!existing)
        return res.status(404).json({ error: 'Trip not found' });
    const result = db
        .prepare('INSERT INTO tours (trip_id, name, date, operator, notes) VALUES (?, ?, ?, ?, ?)')
        .run(tripId, name, date || null, operator || null, notes || null);
    res.status(201).json({ id: result.lastInsertRowid, name, date, operator, notes });
}
export function addItineraryItem(req, res) {
    const tripId = Number(req.params.tripId);
    const { day, time, title, details } = req.body;
    if (day === undefined || !title)
        return res.status(400).json({ error: 'day and title required' });
    const existing = db.prepare('SELECT id FROM trips WHERE id = ? AND user_id = ?').get(tripId, req.user.id);
    if (!existing)
        return res.status(404).json({ error: 'Trip not found' });
    const result = db
        .prepare('INSERT INTO itinerary_items (trip_id, day, time, title, details) VALUES (?, ?, ?, ?, ?)')
        .run(tripId, day, time || null, title, details || null);
    res.status(201).json({ id: result.lastInsertRowid, day, time, title, details });
}
//# sourceMappingURL=tripsController.js.map