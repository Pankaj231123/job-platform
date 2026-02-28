'use client'

import { useState, useEffect } from 'react'
import JobList from '@/components/jobs/JobList'
import JobFilter from '@/components/jobs/JobFilter'
import { fetchJobs } from '@/services/api'

export default function JobsPage() {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true)
        const data = await fetchJobs()
        setJobs(data)
        setFilteredJobs(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadJobs()
  }, [])

  const handleFilter = (filters) => {
    let results = jobs
    if (filters.search) {
      results = results.filter(job =>
        job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.search.toLowerCase())
      )
    }
    if (filters.category) {
      results = results.filter(job => job.category === filters.category)
    }
    if (filters.location) {
      results = results.filter(job => job.location === filters.location)
    }
    setFilteredJobs(results)
  }

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
  if (error) return <div className="text-center text-red-500 py-10">Error: {error}</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Job Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <JobFilter onFilter={handleFilter} jobs={jobs} />
        </div>
        <div className="md:col-span-3">
          <JobList jobs={filteredJobs} />
        </div>
      </div>
    </div>
  )
}
