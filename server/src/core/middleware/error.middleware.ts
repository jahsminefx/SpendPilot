import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { sendError } from '../utils/response.js';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[Global Error Handler]:', err);

  if (err instanceof ZodError) {
    const formattedErrors = err.errors.map(e => ({ path: e.path.join('.'), message: e.message }));
    return sendError(res, 'Validation Failed', 400, formattedErrors);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return sendError(res, message, statusCode, err.errors || undefined);
};
