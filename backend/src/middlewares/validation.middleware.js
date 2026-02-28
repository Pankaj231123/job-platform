const validateRequest = (req, res, next) => {
  // Basic middleware for request validation
  // More specific validation is done in controllers
  next()
}

module.exports = validateRequest
