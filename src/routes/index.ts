import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec } from '../openapi/swagger.js';
import authRouter from './auth.js';
import tripsRouter from './trips.js';
import aiRouter from './ai.js';

export const apiRouter = Router();

apiRouter.get('/openapi.json', (_req, res) => res.json(openApiSpec));
apiRouter.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
apiRouter.use('/auth', authRouter);
apiRouter.use('/trips', tripsRouter);
apiRouter.use('/ai', aiRouter);

