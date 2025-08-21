import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface AuthenticatedRequest extends Request {
	user?: { id: number; email: string };
}

export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
	const header = req.headers.authorization;
	if (!header) return res.status(401).json({ error: 'Missing Authorization header' });
	const token = header.replace('Bearer ', '');
	try {
		const payload = jwt.verify(token, env.jwtSecret) as { id: number; email: string };
		req.user = payload;
		return next();
	} catch (err) {
		return res.status(401).json({ error: 'Invalid token' });
	}
}

export function signJwt(payload: { id: number; email: string }): string {
	return jwt.sign(payload, env.jwtSecret, { expiresIn: '7d' });
}

