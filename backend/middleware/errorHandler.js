import mongoose from 'mongoose'
import { ApiError } from '../utils/ApiError.js'

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' })
  }

  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: 'Invalid resource identifier.' })
  }

  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      message: 'Validation failed.',
      errors: Object.values(error.errors).map((item) => ({
        field: item.path,
        message: item.message,
      })),
    })
  }

  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern || {})[0]
    return res.status(409).json({
      message: field ? `A record with this ${field} already exists.` : 'A record with these details already exists.',
    })
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body must contain valid JSON.' })
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request body is too large.' })
  }

  const statusCode = error instanceof ApiError
    ? error.statusCode
    : Number.isInteger(error.status) && error.status >= 400 && error.status < 500
      ? error.status
      : 500
  const message = statusCode < 500 ? error.message : 'An unexpected server error occurred.'

  if (statusCode >= 500) {
    console.error('API request failed:', error)
  }

  return res.status(statusCode).json({
    message,
    ...(error.details ? { details: error.details } : {}),
    ...(process.env.NODE_ENV === 'development' && statusCode >= 500
      ? { stack: error.stack }
      : {}),
  })
}
