import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen, FileText, Settings, Download, Upload, Shield, Users, HelpCircle, ArrowRight, ExternalLink } from 'lucide-react'

export default function HelpCenter() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen, count: 45 },
    { id: 'getting-started', name: 'Getting Started', icon: FileText, count: 12 },
    { id: 'conversions', name: 'File Conversions', icon: Download, count: 18 },
    { id: 'account', name: 'Account & Settings', icon: Settings, count: 8 },
    { id: 'security', name: 'Security & Privacy', icon: Shield, count: 7 }
  ]

  const helpTopics = [
    {
      id: 1,
      title: 'How to convert Word to PDF',
      category: 'conversions',
      description: 'Learn how to convert your Word documents to PDF format with our easy-to-use tool.',
      tags: ['word', 'pdf', 'conversion'],
      difficulty: 'Beginner'
    },
    {
      id: 2,
      title: 'Creating your first account',
      category: 'getting-started',
      description: 'Step-by-step guide to create your account and start using our file conversion services.',
      tags: ['account', 'registration', 'setup'],
      difficulty: 'Beginner'
    },
    {
      id: 3,
      title: 'Understanding file size limits',
      category: 'conversions',
      description: 'Learn about file size restrictions and how to optimize your files for conversion.',
      tags: ['file size', 'limits', 'optimization'],
      difficulty: 'Intermediate'
    },
    {
      id: 4,
      title: 'Managing your conversion history',
      category: 'account',
      description: 'How to view, download, and manage your previous file conversions.',
      tags: ['history', 'downloads', 'management'],
      difficulty: 'Beginner'
    },
    {
      id: 5,
      title: 'Security features and data protection',
      category: 'security',
      description: 'Learn about our security measures and how we protect your files and data.',
      tags: ['security', 'privacy', 'protection'],
      difficulty: 'Intermediate'
    },
    {
      id: 6,
      title: 'Supported file formats',
      category: 'getting-started',
      description: 'Complete list of supported input and output file formats for all conversion tools.',
      tags: ['formats', 'compatibility', 'supported'],
      difficulty: 'Beginner'
    },
    {
      id: 7,
      title: 'Troubleshooting conversion errors',
      category: 'conversions',
      description: 'Common conversion issues and how to resolve them quickly.',
      tags: ['errors', 'troubleshooting', 'fixes'],
      difficulty: 'Intermediate'
    },
    {
      id: 8,
      title: 'API integration guide',
      category: 'getting-started',
      description: 'How to integrate our file conversion services into your applications.',
      tags: ['api', 'integration', 'developers'],
      difficulty: 'Advanced'
    }
  ]

  const filteredTopics = helpTopics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         topic.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId)
    return category ? category.icon : BookOpen
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Help Center
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Find answers to your questions, learn how to use our tools, and get the most out of your file conversion experience.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Categories */}
        <div className="mb-8">
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search for help topics, guides, or solutions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{category.name}</span>
                  <span className="text-xs bg-slate-200 text-slate-600 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link
            to="/contact"
            className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-200">
                <HelpCircle className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Contact Support</h3>
            </div>
            <p className="text-slate-600 text-sm">Get personalized help from our support team</p>
          </Link>

          <Link
            to="/faq"
            className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors duration-200">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-slate-900">FAQ</h3>
            </div>
            <p className="text-slate-600 text-sm">Find answers to frequently asked questions</p>
          </Link>

          <Link
            to="/status"
            className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors duration-200">
                <Settings className="h-5 w-5 text-orange-600" />
              </div>
              <h3 className="font-semibold text-slate-900">System Status</h3>
            </div>
            <p className="text-slate-600 text-sm">Check the current status of our services</p>
          </Link>

          <Link
            to="/tutorials"
            className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors duration-200">
                <BookOpen className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Tutorials</h3>
            </div>
            <p className="text-slate-600 text-sm">Step-by-step guides and video tutorials</p>
          </Link>
        </div>

        {/* Help Topics */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              {searchTerm ? `Search Results for "${searchTerm}"` : 'Popular Help Topics'}
            </h2>
            <span className="text-slate-600">
              {filteredTopics.length} {filteredTopics.length === 1 ? 'topic' : 'topics'} found
            </span>
          </div>

          {filteredTopics.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No topics found</h3>
              <p className="text-slate-600 mb-4">
                Try adjusting your search terms or browse our categories above.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                }}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear search and show all topics
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {filteredTopics.map((topic) => {
                const Icon = getCategoryIcon(topic.category)
                return (
                  <div
                    key={topic.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                            <Icon className="h-4 w-4 text-slate-600" />
                          </div>
                          <h3 className="text-lg font-semibold text-slate-900">
                            {topic.title}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(topic.difficulty)}`}>
                            {topic.difficulty}
                          </span>
                        </div>
                        <p className="text-slate-600 mb-4">{topic.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {topic.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link
                        to={`/help/${topic.id}`}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium group"
                      >
                        Read more
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Additional Help Resources */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Still need help?
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Our support team is here to help you with any questions or issues you might have.
              We're committed to providing you with the best possible experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                <HelpCircle className="h-4 w-4" />
                Contact Support
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-200 font-medium"
              >
                <FileText className="h-4 w-4" />
                Browse FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
