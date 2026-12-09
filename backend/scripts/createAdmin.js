import bcrypt from 'bcryptjs'
import { connectDB } from '../config/db.js'
import { config } from '../config/env.js'
import User from '../models/User.js'
import mongoose from 'mongoose'

async function createAdmin() {
  const name = process.env.ADMIN_NAME?.trim() || 'Portfolio Admin'
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Set a valid ADMIN_EMAIL in backend/.env before running this command.')
  }

  if (
    !password
    || password === 'replace_with_a_unique_password'
    || password.length < 8
    || Buffer.byteLength(password, 'utf8') > 72
  ) {
    throw new Error('Set an ADMIN_PASSWORD between 8 and 72 bytes in backend/.env.')
  }

  await connectDB()

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    existingUser.role = 'admin'
    await existingUser.save()
    console.log(`Promoted ${email} to admin. The existing password was not changed.`)
    return
  }

  const passwordHash = await bcrypt.hash(password, config.bcryptSaltRounds)
  await User.create({
    name,
    email,
    password: passwordHash,
    role: 'admin',
  })

  console.log(`Admin account created for ${email}.`)
}

createAdmin()
  .catch((error) => {
    console.error('Could not create admin account:', error.message)
    process.exitCode = 1
  })
  .finally(async () => {
    await mongoose.disconnect()
  })
