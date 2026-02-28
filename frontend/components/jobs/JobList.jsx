'use client'

import JobCard from './JobCard'

export default function JobList({ jobs }) {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No jobs found. Try adjusting your filters.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
