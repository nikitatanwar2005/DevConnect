import { Router } from 'express'
import {
  createProject,
  deleteProject,
  getProject,
  listProjects,
  updateProject,
} from '../controllers/projectController.js'
import { authenticate, requireAdmin } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import {
  createProjectValidators,
  projectIdValidator,
  updateProjectValidators,
} from '../validators/projectValidators.js'

const router = Router()

router.get('/', listProjects)
router.get('/:id', projectIdValidator, validate, getProject)
router.post('/', authenticate, requireAdmin, createProjectValidators, validate, createProject)
router.patch('/:id', authenticate, requireAdmin, projectIdValidator, updateProjectValidators, validate, updateProject)
router.delete('/:id', authenticate, requireAdmin, projectIdValidator, validate, deleteProject)

export default router
