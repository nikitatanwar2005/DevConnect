import Skill from '../models/Skill.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

const editableFields = ['name', 'category', 'level', 'sortOrder', 'visible']

export const listSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find({ visible: true })
    .select('-createdBy -__v')
    .sort({ category: 1, sortOrder: 1, name: 1 })
    .lean()

  res.json({ skills })
})

export const createSkill = asyncHandler(async (req, res) => {
  const values = {}
  for (const field of editableFields) {
    if (Object.hasOwn(req.body, field)) {
      values[field] = req.body[field]
    }
  }

  const skill = await Skill.create({
    ...values,
    createdBy: req.user._id,
  })

  res.status(201).json({ skill })
})

export const updateSkill = asyncHandler(async (req, res) => {
  const updates = {}
  for (const field of editableFields) {
    if (Object.hasOwn(req.body, field)) {
      updates[field] = req.body[field]
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'Provide at least one skill field to update.')
  }

  const skill = await Skill.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true },
  ).select('-createdBy -__v')

  if (!skill) {
    throw new ApiError(404, 'Skill was not found.')
  }

  res.json({ skill })
})

export const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id)

  if (!skill) {
    throw new ApiError(404, 'Skill was not found.')
  }

  res.json({ message: 'Skill deleted.' })
})
