const express = require('express')
const cors = require('cors')
const jobRoutes = require('./routes/job.routes')
const applicationRoutes = require('./routes/application.routes')
const errorHandler = require('./middlewares/error.middleware')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

// Error handler (must be last)
app.use(errorHandler)

module.exports = app
