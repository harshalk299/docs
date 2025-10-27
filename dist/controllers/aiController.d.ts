import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
export declare function askAi(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=aiController.d.ts.map