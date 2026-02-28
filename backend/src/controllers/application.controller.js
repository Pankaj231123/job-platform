const Application = require('../models/application.model')
const Job = require('../models/job.model')

// Submit application
exports.submitApplication = async (req, res) => {
  try {
    const { job_id, name, email, resume_link, cover_note } = req.body

    // Validation
    if (!job_id || !name || !email || !resume_link) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      })
    }

    // Check if job exists
    const job = await Job.findById(job_id)
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      })
    }

    // Create application
    const application = await Application.create({
      job_id,
      name,
      email,
      resume_link,
      cover_note: cover_note || '',
    })

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: application,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Get all applications
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('job_id', 'title company')
      .sort({ created_at: -1 })

    res.status(200).json({
      success: true,
      message: 'Applications fetched successfully',
      data: applications,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Get applications for a specific job
exports.getApplicationsByJobId = async (req, res) => {
  try {
    const applications = await Application.find({ job_id: req.params.jobId })
      .populate('job_id', 'title company')
      .sort({ created_at: -1 })

    res.status(200).json({
      success: true,
      message: 'Applications fetched successfully',
      data: applications,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Delete application
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id)

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully',
      data: application,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
