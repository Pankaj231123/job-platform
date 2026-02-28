'use client'

export default function CTASection() {
  return (
    <div className="bg-blue-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Find Your Next Opportunity?</h2>
        <p className="text-xl text-blue-100 mb-8">
          Join thousands of job seekers and explore the latest opportunities
        </p>
        <a href="/jobs" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 inline-block">
          Start Browsing Jobs
        </a>
      </div>
    </div>
  )
}
