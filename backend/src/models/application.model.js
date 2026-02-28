const mongoose = require('mongoose')
const validator = require('validator')

const applicationSchema = new mongoose.Schema(
  {
    job_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job ID is required'],
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      validate: [validator.isEmail, 'Please provide a valid email'],
    },
    resume_link: {
      type: String,
      required: [true, 'Resume link is required'],
      validate: [validator.isURL, 'Please provide a valid URL'],
    },
    cover_note: {
      type: String,
      trim: true,
      maxlength: [5000, 'Cover note cannot exceed 5000 characters'],
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
)

module.exports = mongoose.model('Application', applicationSchema)
