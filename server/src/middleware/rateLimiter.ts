import rateLimit from 'express-rate-limit';
import { config } from '../config/env';

/** Applied to all form-submission endpoints. */
export const formRateLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests. Please wait a few minutes before trying again.',
  },
});

/** Stricter limiter for the quote endpoint. */
export const quoteRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many quote requests. Please try again later.',
  },
});
