import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
export declare function listTrips(req: AuthenticatedRequest, res: Response): void;
export declare function createTrip(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
export declare function getTrip(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
export declare function updateTrip(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
export declare function deleteTrip(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
export declare function addHotel(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
export declare function addTour(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
export declare function addItineraryItem(req: AuthenticatedRequest, res: Response): Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=tripsController.d.ts.map