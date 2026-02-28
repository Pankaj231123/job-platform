'use client'

import { useState, useMemo } from 'react'

export default function JobFilter({ onFilter, jobs }) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')

  const categories = useMemo(() => {
    return [...new Set(jobs.map(job => job.category))]
  }, [jobs])

  const locations = useMemo(() => {
    return [...new Set(jobs.map(job => job.location))]
  }, [jobs])

  const handleFilterChange = () => {
    onFilter({
      search,
      category: selectedCategory,
      location: selectedLocation,
    })
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
  }

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
  }

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value)
  }

  // Trigger filter when any value changes
  const applyFilters = () => {
    handleFilterChange()
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Filters</h3>

      <div className="space-y-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Search
          </label>
          <input
            type="text"
            placeholder="Job title or company..."
            value={search}
            onChange={(e) => {
              handleSearchChange(e)
              setTimeout(handleFilterChange, 100)
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => {
              handleCategoryChange(e)
              setTimeout(handleFilterChange, 100)
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Location
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => {
              handleLocationChange(e)
              setTimeout(handleFilterChange, 100)
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={applyFilters}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Apply Filters
        </button>
      </div>
    </div>
  )
}
