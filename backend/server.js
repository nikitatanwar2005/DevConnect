import app from './app.js'
import { config } from './config/env.js'
import { connectDB } from './config/db.js'
import mongoose from 'mongoose'

async function startServer() {
  await connectDB()

  const server = app.listen(config.port, () => {
    console.log(`DevConnect API listening on http://localhost:${config.port}`)
  })

  async function shutdown(signal) {
    console.log(`${signal} received. Shutting down DevConnect API.`)
    server.close(async (error) => {
      if (error) {
        console.error('HTTP server shutdown failed:', error)
        process.exitCode = 1
      }

      await mongoose.disconnect()
      process.exit()
    })
  }

  process.once('SIGINT', () => shutdown('SIGINT'))
  process.once('SIGTERM', () => shutdown('SIGTERM'))
}

startServer().catch((error) => {
  console.error('Could not start DevConnect API:', error)
  process.exitCode = 1
})
