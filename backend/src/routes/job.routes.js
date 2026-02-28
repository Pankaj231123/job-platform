const express = require('express')
const jobController = require('../controllers/job.controller')

const router = express.Router()

// Routes
router.get('/', jobController.getAllJobs)
router.get('/:id', jobController.getJobById)
router.post('/', jobController.createJob)
router.put('/:id', jobController.updateJob)
router.delete('/:id', jobController.deleteJob)

module.exports = router
