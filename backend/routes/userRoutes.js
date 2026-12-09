import { Router } from 'express'
import { getProfile, updateProfile } from '../controllers/userController.js'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { updateProfileValidators } from '../validators/userValidators.js'

const router = Router()

router.use(authenticate)
router.get('/me', getProfile)
router.patch('/me', updateProfileValidators, validate, updateProfile)

export default router
