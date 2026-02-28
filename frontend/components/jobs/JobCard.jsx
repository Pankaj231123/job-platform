'use client'

import Link from 'next/link'

const categoryColors = {
  'Technology': 'bg-blue-100 text-blue-700',
  'Design': 'bg-pink-100 text-pink-700',
  'Marketing': 'bg-purple-100 text-purple-700',
  'Sales': 'bg-green-100 text-green-700',
  'Finance': 'bg-yellow-100 text-yellow-700',
  'Human Resources': 'bg-red-100 text-red-700',
  'Engineering': 'bg-orange-100 text-orange-700',
  'Business': 'bg-teal-100 text-teal-700',
}

export default function JobCard({ job }) {
  const categoryColor = categoryColors[job.category] || 'bg-gray-100 text-gray-700'
  
  return (
    <Link href={`/jobs/${job._id}`}>
      <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 h-full">
        <div className="flex items-start justify-between mb-3">
          <div className="text-3xl">🏢</div>
          <span className={`${categoryColor} text-xs px-3 py-1 rounded-full font-medium`}>
            {job.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">{job.title}</h3>
        <p className="text-gray-600 font-semibold text-sm mb-2">{job.company}</p>
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
          📍 {job.location}
        </p>
        
        <p className="text-gray-600 text-sm line-clamp-2 mb-4 h-10">
          {job.description}
        </p>
        
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>Posted {new Date(job.created_at).toLocaleDateString()}</span>
          <span className="text-blue-600 font-semibold">Apply →</span>
        </div>
      </div>
    </Link>
  )
}
