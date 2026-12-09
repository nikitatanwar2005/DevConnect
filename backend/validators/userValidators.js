import { body } from 'express-validator'

export const updateProfileValidators = [
  body('name')
    .optional()
    .isString().withMessage('Name must be text.')
    .bail()
    .trim()
    .isLength({ min: 2, max: 80 }).withMessage('Name must be between 2 and 80 characters.'),
  body('title')
    .optional()
    .isString().withMessage('Title must be text.')
    .bail()
    .trim()
    .isLength({ max: 100 }).withMessage('Title must be at most 100 characters.'),
  body('bio')
    .optional()
    .isString().withMessage('Bio must be text.')
    .bail()
    .trim()
    .isLength({ max: 1000 }).withMessage('Bio must be at most 1000 characters.'),
  body('location')
    .optional()
    .isString().withMessage('Location must be text.')
    .bail()
    .trim()
    .isLength({ max: 120 }).withMessage('Location must be at most 120 characters.'),
  body('avatarUrl')
    .optional({ checkFalsy: true })
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('avatarUrl must be an http or https URL.'),
  body('links').optional().isObject({ strict: true }).withMessage('links must be an object.'),
  body('links.website').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Website must be an http or https URL.'),
  body('links.github').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('GitHub link must be an http or https URL.'),
  body('links.linkedin').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('LinkedIn link must be an http or https URL.'),
]
