import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { askAi } from '../controllers/aiController.js';
const router = Router();
router.use(authMiddleware);
router.post('/assistant', askAi);
export default router;
//# sourceMappingURL=ai.js.map