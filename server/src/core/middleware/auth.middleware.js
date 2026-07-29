import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export const authenticateJwt = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized. Access token required.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired access token.' });
  }
};

export const requireTenant = (req, res, next) => {
  const organizationId = req.headers['x-organization-id'] || req.query.organizationId;

  if (!organizationId) {
    return res.status(400).json({ error: 'Missing organization tenant context (x-organization-id header required).' });
  }

  req.organizationId = organizationId;
  next();
};
