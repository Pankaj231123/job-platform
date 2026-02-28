export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateURL = (url) => {
  try {
    new URL(url)
    return true
  } catch (e) {
    return false
  }
}

export const validateJobForm = (formData) => {
  const errors = {}

  if (!formData.title?.trim()) {
    errors.title = 'Job title is required'
  }

  if (!formData.company?.trim()) {
    errors.company = 'Company name is required'
  }

  if (!formData.location?.trim()) {
    errors.location = 'Location is required'
  }

  if (!formData.category?.trim()) {
    errors.category = 'Category is required'
  }

  if (!formData.description?.trim()) {
    errors.description = 'Description is required'
  }

  return errors
}

export const validateApplicationForm = (formData) => {
  const errors = {}

  if (!formData.name?.trim()) {
    errors.name = 'Name is required'
  }

  if (!formData.email?.trim()) {
    errors.email = 'Email is required'
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email'
  }

  if (!formData.resume_link?.trim()) {
    errors.resume_link = 'Resume link is required'
  } else if (!validateURL(formData.resume_link)) {
    errors.resume_link = 'Please enter a valid URL'
  }

  return errors
}
