import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { config } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const authenticate = asyncHandler(async (req, res, next) => {
  const authorization = req.get('Authorization')

  if (!authorization || !authorization.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication required. Provide a Bearer token.')
  }

  const token = authorization.slice('Bearer '.length).trim()
  if (!token) {
    throw new ApiError(401, 'Authentication required. Provide a Bearer token.')
  }

  const payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] })
  if (typeof payload === 'string' || typeof payload.sub !== 'string') {
    throw new ApiError(401, 'Invalid authentication token.')
  }

  const user = await User.findById(payload.sub).select('_id name email role')
  if (!user) {
    throw new ApiError(401, 'The account for this token no longer exists.')
  }

  req.user = user
  next()
})

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return next(new ApiError(403, 'Administrator access is required.'))
  }

  return next()
}
