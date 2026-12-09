import Project from '../models/Project.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

const editableFields = [
  'title',
  'description',
  'techStack',
  'imageUrl',
  'liveUrl',
  'sourceUrl',
  'featured',
  'published',
  'sortOrder',
]

export const listProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ published: true })
    .select('-createdBy -__v')
    .sort({ sortOrder: 1, createdAt: -1 })
    .lean()

  res.json({ projects })
})

export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, published: true })
    .select('-createdBy -__v')
    .lean()

  if (!project) {
    throw new ApiError(404, 'Project was not found.')
  }

  res.json({ project })
})

export const createProject = asyncHandler(async (req, res) => {
  const values = {}
  for (const field of editableFields) {
    if (Object.hasOwn(req.body, field)) {
      values[field] = req.body[field]
    }
  }

  const project = await Project.create({
    ...values,
    createdBy: req.user._id,
  })

  res.status(201).json({ project })
})

export const updateProject = asyncHandler(async (req, res) => {
  const updates = {}
  for (const field of editableFields) {
    if (Object.hasOwn(req.body, field)) {
      updates[field] = req.body[field]
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'Provide at least one project field to update.')
  }

  const project = await Project.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true },
  ).select('-createdBy -__v')

  if (!project) {
    throw new ApiError(404, 'Project was not found.')
  }

  res.json({ project })
})

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id)

  if (!project) {
    throw new ApiError(404, 'Project was not found.')
  }

  res.json({ message: 'Project deleted.' })
})
