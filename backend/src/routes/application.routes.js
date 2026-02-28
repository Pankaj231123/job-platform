const express = require('express')
const applicationController = require('../controllers/application.controller')

const router = express.Router()

// Routes
router.post('/', applicationController.submitApplication)
router.get('/', applicationController.getAllApplications)
router.get('/job/:jobId', applicationController.getApplicationsByJobId)
router.delete('/:id', applicationController.deleteApplication)

module.exports = router
