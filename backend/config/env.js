import dotenv from 'dotenv'

dotenv.config()

const port = Number(process.env.PORT || 5000)
const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS || 12)
const jwtSecret = process.env.JWT_SECRET

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is required. Copy .env.example to .env and configure it.')
}

if (
  !jwtSecret
  || Buffer.byteLength(jwtSecret, 'utf8') < 32
  || jwtSecret.startsWith('replace_with_')
) {
  throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.')
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port between 1 and 65535.')
}

if (!Number.isInteger(saltRounds) || saltRounds < 10 || saltRounds > 15) {
  throw new Error('BCRYPT_SALT_ROUNDS must be an integer between 10 and 15.')
}

export const config = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port,
  mongoUri: process.env.MONGODB_URI,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  bcryptSaltRounds: saltRounds,
})
