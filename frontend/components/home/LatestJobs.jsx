'use client'

import { useEffect, useState } from 'react'
import JobCard from '@/components/jobs/JobCard'
import { fetchJobs } from '@/services/api'

export default function LatestJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await fetchJobs()
        setJobs(data.slice(0, 6))
      } catch (err) {
        console.error('Error loading jobs:', err)
      } finally {
        setLoading(false)
      }
    }
    loadJobs()
  }, [])

  return (
    <div className="container mx-auto px-4 py-16 border-t border-gray-200">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900">
          Latest <span className="text-blue-600">jobs open</span>
        </h2>
        <a href="/jobs" className="text-blue-600 hover:text-blue-700 font-semibold text-sm">View all jobs →</a>
      </div>
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : jobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map(job => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}
