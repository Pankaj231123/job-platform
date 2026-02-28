const Job = require('../models/job.model')

// Get all jobs
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ created_at: -1 })
    res.status(200).json({
      success: true,
      message: 'Jobs fetched successfully',
      data: jobs,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Get single job
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      })
    }
    res.status(200).json({
      success: true,
      message: 'Job fetched successfully',
      data: job,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Create job
exports.createJob = async (req, res) => {
  try {
    const { title, company, location, category, description } = req.body

    // Validation
    if (!title || !company || !location || !category || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      })
    }

    const job = await Job.create({
      title,
      company,
      location,
      category,
      description,
    })

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: job,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Update job
exports.updateJob = async (req, res) => {
  try {
    const { title, company, location, category, description } = req.body

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { title, company, location, category, description },
      { new: true, runValidators: true }
    )

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      data: job,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Delete job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id)

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully',
      data: job,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
