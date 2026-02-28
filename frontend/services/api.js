import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

// Jobs API
export const fetchJobs = async () => {
  const response = await api.get('/jobs')
  return response.data.data || response.data
}

export const fetchJobById = async (id) => {
  const response = await api.get(`/jobs/${id}`)
  return response.data.data || response.data
}

export const createJob = async (jobData) => {
  try {
    const response = await api.post('/jobs', jobData)
    return response.data
  } catch (error) {
    console.error('Create job error:', error.response?.data || error.message)
    throw error
  }
}

export const deleteJob = async (id) => {
  const response = await api.delete(`/jobs/${id}`)
  return response.data
}

// Applications API
export const submitApplication = async (applicationData) => {
  try {
    const response = await api.post('/applications', applicationData)
    return response.data
  } catch (error) {
    console.error('Submit application error:', error.response?.data || error.message)
    throw error
  }
}

export const fetchApplications = async () => {
  const response = await api.get('/applications')
  return response.data.data || response.data
}

export default api
