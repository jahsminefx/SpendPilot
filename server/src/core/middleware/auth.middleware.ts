import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
  organizationId?: string;
}

export const authenticateJwt = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized. Access token required.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as { id: string; email: string };
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired access token.' });
  }
};

export const requireTenant = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const organizationId = req.headers['x-organization-id'] as string || req.query.organizationId as string;

  if (!organizationId) {
    return res.status(400).json({ error: 'Missing organization tenant context (x-organization-id header required).' });
  }

  req.organizationId = organizationId;
  next();
};
