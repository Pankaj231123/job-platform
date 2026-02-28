'use client'

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            <h1 className="text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Discover more than
              <span className="block text-yellow-300">5000+ Jobs</span>
            </h1>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Great platform for the job seeker that searching for new job and want to start a new career sooner.
            </p>
            <div className="flex gap-3 items-center">
              <input 
                type="text" 
                placeholder="Job title or keyword" 
                className="flex-1 px-6 py-3 rounded-lg text-gray-800 focus:outline-none"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                Search my job
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">👨‍💼</div>
              <p className="text-sm text-blue-100">Join 10,000+ job seekers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
