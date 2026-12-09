import { body } from 'express-validator'

export const contactValidators = [
  body('name')
    .isString().withMessage('Name must be text.')
    .bail()
    .trim()
    .isLength({ min: 2, max: 80 }).withMessage('Name must be between 2 and 80 characters.'),
  body('email')
    .isEmail().withMessage('Enter a valid email address.')
    .bail()
    .normalizeEmail()
    .isLength({ max: 254 }).withMessage('Email must be at most 254 characters.'),
  body('subject')
    .optional()
    .isString().withMessage('Subject must be text.')
    .bail()
    .trim()
    .isLength({ max: 160 }).withMessage('Subject must be at most 160 characters.'),
  body('message')
    .isString().withMessage('Message must be text.')
    .bail()
    .trim()
    .isLength({ min: 10, max: 5000 }).withMessage('Message must be between 10 and 5000 characters.'),
]
