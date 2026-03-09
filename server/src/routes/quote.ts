import { Router } from 'express';
import { quoteValidators, validate } from '../middleware/validation';
import { quoteRateLimiter } from '../middleware/rateLimiter';
import { submitQuote } from '../controllers/quoteController';

const router = Router();

router.post('/', quoteRateLimiter, quoteValidators, validate, submitQuote);

export default router;
