'use client'

export default function CategoryGrid() {
  const categories = [
    { id: 1, name: 'Design', icon: '🎨', color: 'text-pink-500', bgColor: 'bg-pink-50' },
    { id: 2, name: 'Sales', icon: '💼', color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { id: 3, name: 'Marketing', icon: '📊', color: 'text-blue-500', bgColor: 'bg-blue-50' },
    { id: 4, name: 'Finance', icon: '💰', color: 'text-green-500', bgColor: 'bg-green-50' },
    { id: 5, name: 'Technology', icon: '💻', color: 'text-indigo-500', bgColor: 'bg-indigo-50' },
    { id: 6, name: 'Engineering', icon: '⚙️', color: 'text-orange-500', bgColor: 'bg-orange-50' },
    { id: 7, name: 'Business', icon: '📈', color: 'text-teal-500', bgColor: 'bg-teal-50' },
    { id: 8, name: 'Human Resources', icon: '👥', color: 'text-red-500', bgColor: 'bg-red-50' },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore by <span className="text-blue-600">category</span></h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {categories.map(category => (
          <div 
            key={category.id} 
            className={`${category.bgColor} p-6 rounded-lg cursor-pointer hover:shadow-lg transition transform hover:scale-105`}
          >
            <div className="text-3xl mb-3">{category.icon}</div>
            <p className="font-semibold text-gray-800 text-sm">{category.name}</p>
            <p className="text-xs text-gray-500 mt-1">305 job available</p>
          </div>
        ))}
      </div>
    </div>
  )
}
