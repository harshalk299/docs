import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env, isProduction } from './config/env.js';
import { apiRouter } from './routes/index.js';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cors({ origin: env.clientOrigin === '*' ? true : env.clientOrigin }));
app.use(morgan(isProduction ? 'combined' : 'dev'));

app.get('/health', (_req, res) => {
	res.json({ status: 'ok', env: env.nodeEnv });
});

app.use('/api', apiRouter);

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
	// Basic error handler
	const status = err.status || 500;
	res.status(status).json({ error: err.message || 'Internal Server Error' });
});

app.listen(env.port, () => {
	console.log(`TripMate API listening on http://localhost:${env.port}`);
});

