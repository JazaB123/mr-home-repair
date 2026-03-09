import { Router } from 'express';
import { contactValidators, validate } from '../middleware/validation';
import { formRateLimiter } from '../middleware/rateLimiter';
import { submitContact } from '../controllers/contactController';

const router = Router();

router.post('/', formRateLimiter, contactValidators, validate, submitContact);

export default router;
