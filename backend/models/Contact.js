import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required.'],
    trim: true,
    minlength: 2,
    maxlength: 80,
  },
  email: {
    type: String,
    required: [true, 'Email is required.'],
    trim: true,
    lowercase: true,
    maxlength: 254,
  },
  subject: { type: String, trim: true, maxlength: 160, default: '' },
  message: {
    type: String,
    required: [true, 'Message is required.'],
    trim: true,
    minlength: 10,
    maxlength: 5000,
  },
  status: {
    type: String,
    enum: ['new', 'read', 'archived'],
    default: 'new',
    index: true,
  },
}, { timestamps: true })

contactSchema.index({ createdAt: -1 })

const Contact = mongoose.model('Contact', contactSchema)

export default Contact
