import { Router } from 'express'
import { login, register } from '../controllers/authController.js'
import { loginLimiter } from '../middleware/rateLimiters.js'
import { validate } from '../middleware/validate.js'
import { loginValidators, registerValidators } from '../validators/authValidators.js'

const router = Router()

router.post('/register', registerValidators, validate, register)
router.post('/login', loginLimiter, loginValidators, validate, login)

export default router
