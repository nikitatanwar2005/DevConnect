import { body } from 'express-validator'

export const registerValidators = [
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
  body('password')
    .isString().withMessage('Password must be text.')
    .bail()
    .isLength({ min: 8, max: 72 }).withMessage('Password must be between 8 and 72 characters.'),
]

export const loginValidators = [
  body('email')
    .isEmail().withMessage('Enter a valid email address.')
    .bail()
    .normalizeEmail()
    .isLength({ max: 254 }).withMessage('Email must be at most 254 characters.'),
  body('password')
    .isString().withMessage('Password must be text.')
    .bail()
    .isLength({ min: 8, max: 72 }).withMessage('Password must be between 8 and 72 characters.'),
]
