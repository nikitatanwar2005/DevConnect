import { body, param, query } from 'express-validator'

export const contactListValidators = [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer.').toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1 and 100.').toInt(),
  query('status').optional().isIn(['new', 'read', 'archived']).withMessage('status must be new, read, or archived.'),
]

export const updateContactStatusValidators = [
  param('id').isMongoId().withMessage('Contact ID is invalid.'),
  body('status').isIn(['new', 'read', 'archived']).withMessage('status must be new, read, or archived.'),
]

export const contactIdValidator = [
  param('id').isMongoId().withMessage('Contact ID is invalid.'),
]
