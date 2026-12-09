import { body, param } from 'express-validator'

export const projectIdValidator = param('id').isMongoId().withMessage('Project ID is invalid.')

function createProjectFieldValidators(update = false) {
  const field = (validator) => update ? validator.optional() : validator

  return [
    field(
      body('title')
        .isString().withMessage('Title must be text.')
        .bail()
        .trim()
        .isLength({ min: 2, max: 120 }).withMessage('Title must be between 2 and 120 characters.'),
    ),
    field(
      body('description')
        .isString().withMessage('Description must be text.')
        .bail()
        .trim()
        .isLength({ min: 10, max: 3000 }).withMessage('Description must be between 10 and 3000 characters.'),
    ),
    field(body('techStack').optional().isArray({ max: 20 }).withMessage('techStack must be an array of up to 20 items.')),
    field(
      body('techStack.*')
        .optional()
        .isString().withMessage('Each technology must be text.')
        .bail()
        .trim()
        .isLength({ min: 1, max: 40 }).withMessage('Each technology must be between 1 and 40 characters.'),
    ),
    field(body('imageUrl').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('imageUrl must be an http or https URL.')),
    field(body('liveUrl').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('liveUrl must be an http or https URL.')),
    field(body('sourceUrl').optional({ checkFalsy: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('sourceUrl must be an http or https URL.')),
    field(body('featured').optional().isBoolean().withMessage('featured must be a boolean.').toBoolean()),
    field(body('published').optional().isBoolean().withMessage('published must be a boolean.').toBoolean()),
    field(body('sortOrder').optional().isInt({ min: 0, max: 10000 }).withMessage('sortOrder must be between 0 and 10000.').toInt()),
  ]
}

export const createProjectValidators = createProjectFieldValidators()
export const updateProjectValidators = createProjectFieldValidators(true)
