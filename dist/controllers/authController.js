import { Request, Response } from 'express';
import { db } from '../db/conn.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { signJwt } from '../middleware/auth.js';
export async function register(req, res) {
    const { email, password } = req.body;
    if (!email || !password)
        return res.status(400).json({ error: 'email and password required' });
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing)
        return res.status(409).json({ error: 'Email already registered' });
    const password_hash = await hashPassword(password);
    const result = db
        .prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)')
        .run(email, password_hash);
    return res.status(201).json({ id: result.lastInsertRowid, email });
}
export async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password)
        return res.status(400).json({ error: 'email and password required' });
    const user = db.prepare('SELECT id, email, password_hash FROM users WHERE email = ?').get(email);
    if (!user)
        return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await verifyPassword(password, user.password_hash);
    if (!ok)
        return res.status(401).json({ error: 'Invalid credentials' });
    const token = signJwt({ id: user.id, email: user.email });
    return res.json({ token });
}
//# sourceMappingURL=authController.js.map