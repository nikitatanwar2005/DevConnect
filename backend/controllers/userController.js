import User from '../models/User.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { serializeUser } from '../utils/serializeUser.js'

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
  if (!user) {
    throw new ApiError(404, 'User profile was not found.')
  }

  res.json({ user: serializeUser(user) })
})

export const updateProfile = asyncHandler(async (req, res) => {
  const editableFields = ['name', 'title', 'bio', 'location', 'avatarUrl']
  const updates = {}

  for (const field of editableFields) {
    if (Object.hasOwn(req.body, field)) {
      updates[field] = req.body[field]
    }
  }

  const user = await User.findById(req.user._id)
  if (!user) {
    throw new ApiError(404, 'User profile was not found.')
  }

  if (req.body.links) {
    updates.links = {
      ...user.links.toObject(),
      ...req.body.links,
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'Provide at least one profile field to update.')
  }

  user.set(updates)
  await user.save()

  res.json({ user: serializeUser(user) })
})
