import mongoose from 'mongoose'

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Skill name is required.'],
    trim: true,
    minlength: 1,
    maxlength: 60,
    lowercase: true,
  },
  category: {
    type: String,
    required: [true, 'Skill category is required.'],
    enum: ['frontend', 'backend', 'database', 'tools', 'other'],
    lowercase: true,
  },
  level: { type: Number, min: 0, max: 100, default: 70 },
  sortOrder: { type: Number, min: 0, max: 10000, default: 0 },
  visible: { type: Boolean, default: true },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, { timestamps: true })

skillSchema.index({ name: 1, category: 1 }, { unique: true })
skillSchema.index({ visible: 1, category: 1, sortOrder: 1 })

const Skill = mongoose.model('Skill', skillSchema)

export default Skill
