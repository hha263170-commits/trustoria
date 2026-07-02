import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: any;
}

const JWT_SECRET = process.env.JWT_SECRET || 'trustoria-secret-key-123';

console.log('[AUTH] JWT_SECRET loaded:', JWT_SECRET.substring(0, 20) + '...');

export const requireAuth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('[AUTH] Missing or invalid auth header');
    return res.status(401).json({ error: 'Unauthorized: Missing token' });
  }

  const token = authHeader.split('Bearer ')[1];
  console.log('[AUTH] Token received:', token.substring(0, 30) + '...');

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    console.log('[AUTH] Token verified successfully:', decoded.uid);
    req.user = decoded;
    return next();
  } catch (err: any) {
    console.log('[AUTH] Token verification failed:', err.message);
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
  }
};
