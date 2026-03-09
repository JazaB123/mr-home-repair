import type { Request, Response, NextFunction } from 'express';
import { config } from '../config/env';

export interface AppError extends Error {
  statusCode?: number;
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const statusCode = err.statusCode ?? 500;
  const message =
    config.isProd && statusCode === 500
      ? 'Internal server error'
      : err.message ?? 'Internal server error';

  if (statusCode === 500) {
    console.error('[server error]', err);
  }

  res.status(statusCode).json({
    success: false,
    error: message,
  });
}

export function notFound(_req: Request, res: Response): void {
  res.status(404).json({ success: false, error: 'Route not found' });
}
