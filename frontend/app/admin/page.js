'use client'

import { useState, useEffect } from 'react'
import JobForm from '@/components/admin/JobForm'
import AdminJobTable from '@/components/admin/AdminJobTable'
import { fetchJobs, deleteJob } from '@/services/api'

export default function AdminPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      setLoading(true)
      const data = await fetchJobs()
      setJobs(data)
    } catch (err) {
      console.error('Error loading jobs:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleJobAdded = () => {
    setShowForm(false)
    loadJobs()
  }

  const handleDelete = async (jobId) => {
    if (!confirm('Are you sure you want to delete this job?')) return
    try {
      await deleteJob(jobId)
      loadJobs()
    } catch (err) {
      console.error('Error deleting job:', err)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          {showForm ? 'Cancel' : 'Add New Job'}
        </button>
      </div>

      {showForm && <JobForm onJobAdded={handleJobAdded} />}

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">All Jobs</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <AdminJobTable jobs={jobs} onDelete={handleDelete} />
        )}
      </div>
    </div>
  )
}
