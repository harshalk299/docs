import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { listTrips, createTrip, getTrip, updateTrip, deleteTrip, addHotel, addTour, addItineraryItem, } from '../controllers/tripsController.js';
const router = Router();
router.use(authMiddleware);
router.get('/', listTrips);
router.post('/', createTrip);
router.get('/:tripId', getTrip);
router.put('/:tripId', updateTrip);
router.delete('/:tripId', deleteTrip);
router.post('/:tripId/hotels', addHotel);
router.post('/:tripId/tours', addTour);
router.post('/:tripId/itinerary', addItineraryItem);
export default router;
//# sourceMappingURL=trips.js.map