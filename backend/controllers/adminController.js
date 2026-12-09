import Contact from '../models/Contact.js'
import Project from '../models/Project.js'
import Skill from '../models/Skill.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const listAllProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find()
    .select('-createdBy -__v')
    .sort({ sortOrder: 1, createdAt: -1 })
    .lean()

  res.json({ projects })
})

export const listAllSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find()
    .select('-createdBy -__v')
    .sort({ category: 1, sortOrder: 1, name: 1 })
    .lean()

  res.json({ skills })
})

export const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    projectCount,
    publishedProjectCount,
    skillCount,
    messageCount,
    unreadMessageCount,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
    Skill.countDocuments(),
    Contact.countDocuments(),
    Contact.countDocuments({ status: 'new' }),
  ])

  res.json({
    projects: { total: projectCount, published: publishedProjectCount },
    skills: { total: skillCount },
    messages: { total: messageCount, unread: unreadMessageCount },
  })
})

export const listMessages = asyncHandler(async (req, res) => {
  const page = req.query.page || 1
  const limit = req.query.limit || 20
  const filter = req.query.status ? { status: req.query.status } : {}

  const [messages, total] = await Promise.all([
    Contact.find(filter)
      .select('-__v')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Contact.countDocuments(filter),
  ])

  res.json({
    messages,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  })
})

export const updateMessageStatus = asyncHandler(async (req, res) => {
  const message = await Contact.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true },
  ).select('-__v')

  if (!message) {
    throw new ApiError(404, 'Contact message was not found.')
  }

  res.json({ message })
})

export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await Contact.findByIdAndDelete(req.params.id)

  if (!message) {
    throw new ApiError(404, 'Contact message was not found.')
  }

  res.json({ message: 'Contact message deleted.' })
})
