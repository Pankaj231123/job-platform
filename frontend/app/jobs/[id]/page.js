'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import ApplyForm from '@/components/jobs/ApplyForm'
import { fetchJobById } from '@/services/api'

export default function JobDetailPage() {
  const params = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const loadJob = async () => {
      try {
        setLoading(true)
        const data = await fetchJobById(params.id)
        setJob(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadJob()
  }, [params.id])

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
  if (error) return <div className="text-center text-red-500 py-10">Error: {error}</div>
  if (!job) return <div className="text-center py-10">Job not found</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{job.title}</h1>
          <div className="mb-6 text-gray-600">
            <p className="text-lg font-semibold">{job.company}</p>
            <p>{job.location} • {job.category}</p>
            <p className="mt-2">Posted: {new Date(job.created_at).toLocaleDateString()}</p>
          </div>
          
          <div className="prose prose-sm max-w-none mb-6">
            <h2 className="text-2xl font-bold mt-6 mb-3">Description</h2>
            <p>{job.description}</p>
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-20">
            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              {showForm ? 'Hide Application Form' : 'Apply Now'}
            </button>
            
            {showForm && <ApplyForm jobId={job._id} jobTitle={job.title} />}
          </div>
        </div>
      </div>
    </div>
  )
}
