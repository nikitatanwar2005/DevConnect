import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { config } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { serializeUser } from '../utils/serializeUser.js'

function createToken(user) {
  return jwt.sign(
    { role: user.role },
    config.jwtSecret,
    {
      subject: user._id.toString(),
      expiresIn: config.jwtExpiresIn,
      algorithm: 'HS256',
    },
  )
}

function authResponse(user, res, statusCode) {
  return res.status(statusCode).json({
    token: createToken(user),
    user: serializeUser(user),
  })
}

export const register = asyncHandler(async (req, res) => {
  if (Buffer.byteLength(req.body.password, 'utf8') > 72) {
    throw new ApiError(400, 'Password must be no more than 72 bytes.')
  }

  const password = await bcrypt.hash(req.body.password, config.bcryptSaltRounds)
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password,
  })

  return authResponse(user, res, 201)
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new ApiError(401, 'Email or password is incorrect.')
  }

  const user = await User.findOne({ email }).select('+password')
  const passwordMatches = user ? await bcrypt.compare(password, user.password) : false

  if (!passwordMatches) {
    throw new ApiError(401, 'Email or password is incorrect.')
  }

  return authResponse(user, res, 200)
})
