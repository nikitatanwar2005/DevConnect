import mongoose from 'mongoose'

const linkSchema = new mongoose.Schema({
  website: { type: String, trim: true, maxlength: 300, default: '' },
  github: { type: String, trim: true, maxlength: 300, default: '' },
  linkedin: { type: String, trim: true, maxlength: 300, default: '' },
}, { _id: false })

const userSchema = new mongoose.Schema({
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
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 254,
    index: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required.'],
    select: false,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
    required: true,
  },
  title: { type: String, trim: true, maxlength: 100, default: '' },
  bio: { type: String, trim: true, maxlength: 1000, default: '' },
  location: { type: String, trim: true, maxlength: 120, default: '' },
  avatarUrl: { type: String, trim: true, maxlength: 500, default: '' },
  links: { type: linkSchema, default: () => ({}) },
}, { timestamps: true })

userSchema.set('toJSON', {
  transform(_document, returned) {
    delete returned.password
    delete returned.__v
    return returned
  },
})

const User = mongoose.model('User', userSchema)

export default User
