import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header)
        return res.status(401).json({ error: 'Missing Authorization header' });
    const token = header.replace('Bearer ', '');
    try {
        const payload = jwt.verify(token, env.jwtSecret);
        req.user = payload;
        return next();
    }
    catch (err) {
        return res.status(401).json({ error: 'Invalid token' });
    }
}
export function signJwt(payload) {
    return jwt.sign(payload, env.jwtSecret, { expiresIn: '7d' });
}
//# sourceMappingURL=auth.js.map