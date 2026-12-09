import rateLimit from 'express-rate-limit'

function createLimiter(message, max, windowMs) {
  return rateLimit({
    windowMs,
    limit: max,
    standardHeaders: true,
    legacyHeaders: false,
    handler(_req, res) {
      res.status(429).json({ message })
    },
  })
}

export const loginLimiter = createLimiter(
  'Too many login attempts. Please try again in 15 minutes.',
  10,
  15 * 60 * 1000,
)

export const contactLimiter = createLimiter(
  'Too many messages were submitted. Please try again later.',
  10,
  60 * 60 * 1000,
)
