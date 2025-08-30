import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void => {
  console.error('Error:', error);

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err: any) => err.message);
    sendError(res, 'Validation Error', messages.join(', '), 400);
    return;
  }

  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    sendError(res, `${field} already exists`, undefined, 400);
    return;
  }

  if (error.name === 'CastError') {
    sendError(res, 'Invalid ID format', undefined, 400);
    return;
  }

  if (error.name === 'JsonWebTokenError') {
    sendError(res, 'Invalid token', undefined, 401);
    return;
  }

  if (error.name === 'TokenExpiredError') {
    sendError(res, 'Token expired', undefined, 401);
    return;
  }

  sendError(res, 'Internal server error', undefined, 500);
};