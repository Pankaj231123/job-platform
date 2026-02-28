'use client'

export default function AdminJobTable({ jobs, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white rounded-lg shadow-md">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Job Title</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Company</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Posted</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, index) => (
            <tr key={job._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} >
              <td className="px-6 py-4 text-sm text-gray-800">{job.title}</td>
              <td className="px-6 py-4 text-sm text-gray-800">{job.company}</td>
              <td className="px-6 py-4 text-sm text-gray-800">{job.location}</td>
              <td className="px-6 py-4 text-sm text-gray-800">{job.category}</td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {new Date(job.created_at).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-sm">
                <button
                  onClick={() => onDelete(job._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
