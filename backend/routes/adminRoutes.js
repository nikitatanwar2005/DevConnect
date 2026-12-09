import { Router } from 'express'
import {
  getDashboardStats,
  listMessages,
  listAllProjects,
  listAllSkills,
  deleteMessage,
  updateMessageStatus,
} from '../controllers/adminController.js'
import { authenticate, requireAdmin } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import {
  contactListValidators,
  contactIdValidator,
  updateContactStatusValidators,
} from '../validators/adminValidators.js'

const router = Router()

router.use(authenticate, requireAdmin)
router.get('/stats', getDashboardStats)
router.get('/projects', listAllProjects)
router.get('/skills', listAllSkills)
router.get('/messages', contactListValidators, validate, listMessages)
router.patch('/messages/:id', updateContactStatusValidators, validate, updateMessageStatus)
router.delete('/messages/:id', contactIdValidator, validate, deleteMessage)

export default router
