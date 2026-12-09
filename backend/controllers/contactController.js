import Contact from '../models/Contact.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const submitContact = asyncHandler(async (req, res) => {
  const contact = await Contact.create({
    name: req.body.name,
    email: req.body.email,
    subject: req.body.subject || '',
    message: req.body.message,
  })

  res.status(201).json({
    message: 'Your message was received.',
    id: contact._id,
  })
})
