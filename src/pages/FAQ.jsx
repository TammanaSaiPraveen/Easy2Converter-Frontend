import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronDown, ChevronUp, HelpCircle, FileText, Settings, Download, Shield, Users, ExternalLink } from 'lucide-react'

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedItems, setExpandedItems] = useState(new Set([1, 3])) // Pre-expand some items

  const categories = [
    { id: 'all', name: 'All Questions', icon: HelpCircle, count: 32 },
    { id: 'general', name: 'General', icon: FileText, count: 8 },
    { id: 'conversions', name: 'File Conversions', icon: Download, count: 12 },
    { id: 'account', name: 'Account & Billing', icon: Users, count: 6 },
    { id: 'technical', name: 'Technical Issues', icon: Settings, count: 4 },
    { id: 'security', name: 'Security & Privacy', icon: Shield, count: 2 }
  ]

  const faqItems = [
    {
      id: 1,
      question: 'What file formats do you support?',
      answer: 'We support a wide range of file formats including PDF, Word (.docx, .doc), Excel (.xlsx, .xls), PowerPoint (.pptx, .ppt), JPG, PNG, HTML, and many more. You can convert between most common formats. Check our supported formats page for a complete list.',
      category: 'general',
      tags: ['formats', 'supported', 'conversion']
    },
    {
      id: 2,
      question: 'How do I convert a Word document to PDF?',
      answer: 'Converting Word to PDF is simple: 1) Upload your Word document, 2) Select PDF as the output format, 3) Click convert, 4) Download your converted PDF. The process usually takes just a few seconds.',
      category: 'conversions',
      tags: ['word', 'pdf', 'how-to']
    },
    {
      id: 3,
      question: 'Is there a file size limit?',
      answer: 'Yes, we have file size limits to ensure optimal performance. Free users can upload files up to 50MB, while premium users can upload files up to 100MB. For larger files, we recommend using our desktop application.',
      category: 'general',
      tags: ['file size', 'limits', 'upload']
    },
    {
      id: 4,
      question: 'How secure are my files?',
      answer: 'Your files are completely secure. We use bank-level encryption (256-bit SSL) for file transfers, automatically delete files after 24 hours, and never store or access your content. Your privacy is our top priority.',
      category: 'security',
      tags: ['security', 'privacy', 'encryption']
    },
    {
      id: 5,
      question: 'Can I convert multiple files at once?',
      answer: 'Yes! Premium users can convert up to 10 files simultaneously. Free users can convert one file at a time. Batch conversion is perfect for processing multiple documents efficiently.',
      category: 'conversions',
      tags: ['batch', 'multiple', 'premium']
    },
    {
      id: 6,
      question: 'What if my conversion fails?',
      answer: 'If a conversion fails, first check that your file isn\'t corrupted or password-protected. Try converting a smaller file or different format. If the issue persists, contact our support team with the error details.',
      category: 'technical',
      tags: ['errors', 'troubleshooting', 'support']
    },
    {
      id: 7,
      question: 'How do I create an account?',
      answer: 'Creating an account is free and easy. Click the "Sign Up" button in the top right corner, enter your email and choose a password. You\'ll receive a confirmation email to verify your account.',
      category: 'account',
      tags: ['registration', 'signup', 'account']
    },
    {
      id: 8,
      question: 'Do you offer API access?',
      answer: 'Yes, we provide a robust API for developers and businesses. You can integrate our conversion services into your applications. Visit our API documentation page for details and pricing.',
      category: 'technical',
      tags: ['api', 'developers', 'integration']
    },
    {
      id: 9,
      question: 'How long do you keep my files?',
      answer: 'We automatically delete all uploaded files after 24 hours for security reasons. Converted files are available for download for the same period. We never store your files permanently.',
      category: 'security',
      tags: ['storage', 'deletion', 'retention']
    },
    {
      id: 10,
      question: 'Can I convert scanned PDFs to text?',
      answer: 'Yes, we offer OCR (Optical Character Recognition) technology that can extract text from scanned PDFs. This feature is available for premium users and provides high accuracy text extraction.',
      category: 'conversions',
      tags: ['ocr', 'scanned', 'text extraction']
    },
    {
      id: 11,
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay. All payments are processed securely through Stripe, a trusted payment processor.',
      category: 'account',
      tags: ['payment', 'billing', 'credit cards']
    },
    {
      id: 12,
      question: 'How do I cancel my subscription?',
      answer: 'You can cancel your subscription anytime from your account settings. Go to Profile > Billing > Manage Subscription and click "Cancel Subscription". Your access will continue until the end of your current billing period.',
      category: 'account',
      tags: ['subscription', 'cancellation', 'billing']
    },
    {
      id: 13,
      question: 'Do you support mobile devices?',
      answer: 'Absolutely! Our website is fully responsive and works perfectly on all mobile devices including smartphones and tablets. You can convert files on the go from anywhere.',
      category: 'general',
      tags: ['mobile', 'responsive', 'devices']
    },
    {
      id: 14,
      question: 'What\'s the difference between free and premium?',
      answer: 'Free users get basic conversion features with file size limits. Premium users get unlimited conversions, larger file sizes, batch processing, priority support, and advanced features like OCR and watermarking.',
      category: 'account',
      tags: ['premium', 'features', 'comparison']
    },
    {
      id: 15,
      question: 'Can I convert password-protected files?',
      answer: 'No, we cannot convert password-protected or encrypted files for security reasons. Please remove the password protection before uploading your file for conversion.',
      category: 'conversions',
      tags: ['password', 'protected', 'security']
    },
    {
      id: 16,
      question: 'How accurate are the conversions?',
      answer: 'Our conversions maintain 99%+ accuracy for most file types. Text, formatting, and layout are preserved as much as possible. For complex documents, we recommend reviewing the output and making minor adjustments if needed.',
      category: 'conversions',
      tags: ['accuracy', 'quality', 'formatting']
    }
  ]

  const filteredItems = faqItems.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const toggleItem = (id) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId)
    return category ? category.icon : HelpCircle
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Find quick answers to common questions about our file conversion services, account management, and technical support.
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
              placeholder="Search for questions or topics..."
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

        {/* FAQ Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              {searchTerm ? `Search Results for "${searchTerm}"` : 'All Questions'}
            </h2>
            <span className="text-slate-600">
              {filteredItems.length} {filteredItems.length === 1 ? 'question' : 'questions'} found
            </span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No questions found</h3>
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
                Clear search and show all questions
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item) => {
                const Icon = getCategoryIcon(item.category)
                const isExpanded = expandedItems.has(item.id)
                
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-200"
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full p-6 text-left flex items-start justify-between hover:bg-slate-50 transition-colors duration-200"
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-4 w-4 text-slate-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 mb-2">
                            {item.question}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-slate-100 text-slate-600 rounded-full text-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        {isExpanded ? (
                          <ChevronUp className="h-5 w-5 text-slate-400" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-slate-400" />
                        )}
                      </div>
                    </button>
                    
                    {isExpanded && (
                      <div className="px-6 pb-6">
                        <div className="border-t border-slate-200 pt-4">
                          <p className="text-slate-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Additional Help */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Didn't find what you're looking for?
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Our support team is here to help with any specific questions or issues you might have.
              Don't hesitate to reach out for personalized assistance.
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
                to="/help"
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-200 font-medium"
              >
                <FileText className="h-4 w-4" />
                Browse Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
