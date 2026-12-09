import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required.'],
    trim: true,
    minlength: 2,
    maxlength: 120,
  },
  description: {
    type: String,
    required: [true, 'Project description is required.'],
    trim: true,
    minlength: 10,
    maxlength: 3000,
  },
  techStack: {
    type: [{ type: String, trim: true, maxlength: 40 }],
    default: [],
    validate: [(items) => items.length <= 20, 'A project can have at most 20 technologies.'],
  },
  imageUrl: { type: String, trim: true, maxlength: 500, default: '' },
  liveUrl: { type: String, trim: true, maxlength: 500, default: '' },
  sourceUrl: { type: String, trim: true, maxlength: 500, default: '' },
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
  sortOrder: { type: Number, min: 0, max: 10000, default: 0 },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, { timestamps: true })

projectSchema.index({ published: 1, sortOrder: 1, createdAt: -1 })

const Project = mongoose.model('Project', projectSchema)

export default Project
