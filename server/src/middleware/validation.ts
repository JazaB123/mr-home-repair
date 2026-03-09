import { body, validationResult } from 'express-validator';
import type { Request, Response, NextFunction } from 'express';

/** Run validators and return 422 if any fail. */
export function validate(req: Request, res: Response, next: NextFunction): void {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(422).json({
      success: false,
      error: errors
        .array()
        .map((e) => e.msg)
        .join(', '),
    });
    return;
  }
  next();
}

export const contactValidators = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').normalizeEmail().isEmail().withMessage('A valid email is required'),
  body('phone').trim().optional({ checkFalsy: true }).isLength({ max: 30 }),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ max: 2000 })
    .withMessage('Message must be under 2000 characters'),
];

export const quoteValidators = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').normalizeEmail().isEmail().withMessage('A valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required').isLength({ max: 30 }),
  body('serviceType')
    .trim()
    .notEmpty()
    .withMessage('Service type is required')
    .isIn(['home-renovations', 'building-alterations', 'construction-projects'])
    .withMessage('Invalid service type'),
  body('projectDescription')
    .trim()
    .notEmpty()
    .withMessage('Project description is required')
    .isLength({ max: 5000 }),
  body('budget').trim().optional({ checkFalsy: true }).isLength({ max: 80 }),
  body('timeline').trim().optional({ checkFalsy: true }).isLength({ max: 80 }),
];
