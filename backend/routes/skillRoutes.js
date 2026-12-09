import { Router } from 'express'
import {
  createSkill,
  deleteSkill,
  listSkills,
  updateSkill,
} from '../controllers/skillController.js'
import { authenticate, requireAdmin } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import {
  createSkillValidators,
  skillIdValidator,
  updateSkillValidators,
} from '../validators/skillValidators.js'

const router = Router()

router.get('/', listSkills)
router.post('/', authenticate, requireAdmin, createSkillValidators, validate, createSkill)
router.patch('/:id', authenticate, requireAdmin, skillIdValidator, updateSkillValidators, validate, updateSkill)
router.delete('/:id', authenticate, requireAdmin, skillIdValidator, validate, deleteSkill)

export default router
