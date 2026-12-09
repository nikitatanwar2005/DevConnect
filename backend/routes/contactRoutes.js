import { Router } from 'express'
import { submitContact } from '../controllers/contactController.js'
import { contactLimiter } from '../middleware/rateLimiters.js'
import { validate } from '../middleware/validate.js'
import { contactValidators } from '../validators/contactValidators.js'

const router = Router()

router.post('/', contactLimiter, contactValidators, validate, submitContact)

export default router
