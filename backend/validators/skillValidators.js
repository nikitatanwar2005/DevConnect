import { body, param } from 'express-validator'

export const skillIdValidator = param('id').isMongoId().withMessage('Skill ID is invalid.')

function createSkillFieldValidators(update = false) {
  const field = (validator) => update ? validator.optional() : validator

  return [
    field(
      body('name')
        .isString().withMessage('Skill name must be text.')
        .bail()
        .trim()
        .isLength({ min: 1, max: 60 }).withMessage('Skill name must be between 1 and 60 characters.'),
    ),
    field(
      body('category')
        .isIn(['frontend', 'backend', 'database', 'tools', 'other'])
        .withMessage('Category must be frontend, backend, database, tools, or other.'),
    ),
    field(body('level').optional().isInt({ min: 0, max: 100 }).withMessage('level must be between 0 and 100.').toInt()),
    field(body('sortOrder').optional().isInt({ min: 0, max: 10000 }).withMessage('sortOrder must be between 0 and 10000.').toInt()),
    field(body('visible').optional().isBoolean().withMessage('visible must be a boolean.').toBoolean()),
  ]
}

export const createSkillValidators = createSkillFieldValidators()
export const updateSkillValidators = createSkillFieldValidators(true)
