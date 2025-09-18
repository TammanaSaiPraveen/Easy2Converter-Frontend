import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ToolCard from '../components/ToolCard.jsx'
import { FileText, FileType2, FileSpreadsheet, FileImage, Presentation, Search, Sparkles, Zap, Shield, Users } from 'lucide-react'
import { buildApiUrl } from '../config/api.js'

export default function Index() {
  const [backendStatus, setBackendStatus] = useState('checking')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkBackendStatus()
    // Simulate loading animation
    setTimeout(() => setIsLoading(false), 1000)
  }, [])

  const checkBackendStatus = async () => {
    try {
      const response = await fetch(buildApiUrl('/health'), {
        method: 'GET',
        signal: AbortSignal.timeout(3000)
      })
      setBackendStatus(response.ok ? 'connected' : 'error')
    } catch (error) {
      setBackendStatus('error')
    }
  }

  const tools = [
    // Convert
    { to: '/t/pdf-to-word', title: 'PDF to Word', description: 'Convert PDFs to editable DOC/DOCX.', Icon: FileText, accentClasses: 'bg-blue-100 text-blue-600', category: 'convert', popular: true },
    { to: '/t/word-to-pdf', title: 'Word to PDF', description: 'Make Word files easy to share.', Icon: FileType2, accentClasses: 'bg-indigo-100 text-indigo-600', category: 'convert', popular: true },
    { to: '/t/pdf-to-powerpoint', title: 'PDF to PowerPoint', description: 'Get editable PPT/PPTX slides.', Icon: Presentation, accentClasses: 'bg-orange-100 text-orange-600', category: 'convert' },
    { to: '/t/powerpoint-to-pdf', title: 'PowerPoint to PDF', description: 'Share slides as PDF.', Icon: Presentation, accentClasses: 'bg-orange-100 text-orange-600', category: 'convert' },
    { to: '/t/pdf-to-excel', title: 'PDF to Excel', description: 'Extract tables to Excel.', Icon: FileSpreadsheet, accentClasses: 'bg-green-100 text-green-600', category: 'convert', popular: true },
    // Images
    { to: '/t/jpg-to-pdf', title: 'JPG to PDF', description: 'Images to PDF in seconds.', Icon: FileImage, accentClasses: 'bg-yellow-100 text-yellow-600', category: 'convert' },
    { to: '/t/pdf-to-jpg', title: 'PDF to JPG', description: 'Pages to JPG or extract images.', Icon: FileImage, accentClasses: 'bg-amber-100 text-amber-600', category: 'convert' },
    // Organize & Optimize
    { to: '/t/merge-pdf', title: 'Merge PDF', description: 'Combine PDFs in your chosen order.', Icon: FileType2, accentClasses: 'bg-slate-100 text-slate-700', category: 'organize', popular: true },
    { to: '/t/split-pdf', title: 'Split PDF', description: 'Split pages into separate PDFs.', Icon: FileType2, accentClasses: 'bg-indigo-50 text-indigo-600', category: 'organize' },
    { to: '/t/compress-pdf', title: 'Compress PDF', description: 'Reduce PDF size with great quality.', Icon: FileType2, accentClasses: 'bg-rose-100 text-rose-600', category: 'organize' },
    { to: '/t/organize-pdf', title: 'Organize PDF', description: 'Sort, reorder, or delete pages.', Icon: FileType2, accentClasses: 'bg-stone-50 text-stone-700', category: 'organize' },
    // Edit & Security
    { to: '/t/edit-pdf', title: 'Edit PDF', description: 'Add text, images, and annotations.', Icon: FileType2, accentClasses: 'bg-purple-50 text-purple-600', category: 'edit' },
    { to: '/t/sign-pdf', title: 'Sign PDF', description: 'Sign or request e-signatures.', Icon: FileType2, accentClasses: 'bg-cyan-50 text-cyan-600', category: 'edit' },
    { to: '/t/watermark-pdf', title: 'Watermark', description: 'Add text or image watermark.', Icon: FileType2, accentClasses: 'bg-fuchsia-50 text-fuchsia-600', category: 'edit' },
    { to: '/t/rotate-pdf', title: 'Rotate PDF', description: 'Rotate pages the way you need.', Icon: FileType2, accentClasses: 'bg-teal-50 text-teal-600', category: 'edit' },
    { to: '/t/html-to-pdf', title: 'HTML to PDF', description: 'Convert webpages to PDF.', Icon: FileType2, accentClasses: 'bg-blue-50 text-blue-700', category: 'convert' },
    { to: '/t/unlock-pdf', title: 'Unlock PDF', description: 'Remove password protection.', Icon: FileType2, accentClasses: 'bg-amber-50 text-amber-700', category: 'security' },
    { to: '/t/protect-pdf', title: 'Protect PDF', description: 'Encrypt with a password.', Icon: FileType2, accentClasses: 'bg-lime-50 text-lime-700', category: 'security' },
    // Other useful tools
    { to: '/t/pdf-to-pdfa', title: 'PDF to PDF/A', description: 'Archive-friendly PDF/A output.', Icon: FileType2, accentClasses: 'bg-emerald-50 text-emerald-700', category: 'convert' },
    { to: '/t/page-numbers', title: 'Page numbers', description: 'Add page numbers to PDFs.', Icon: FileType2, accentClasses: 'bg-sky-50 text-sky-700', category: 'edit' },
    { to: '/t/scan-to-pdf', title: 'Scan to PDF', description: 'Capture scans to your browser.', Icon: FileType2, accentClasses: 'bg-cyan-50 text-cyan-700', category: 'organize' },
    { to: '/t/repair-pdf', title: 'Repair PDF', description: 'Recover data from corrupt PDFs.', Icon: FileType2, accentClasses: 'bg-red-50 text-red-600', category: 'organize' },
    { to: '/t/ocr-pdf', title: 'OCR PDF', description: 'Recognize text in scans.', Icon: FileType2, accentClasses: 'bg-pink-50 text-pink-700', category: 'organize' },
    { to: '/t/compare-pdf', title: 'Compare PDF', description: 'Side-by-side document comparison.', Icon: FileType2, accentClasses: 'bg-stone-50 text-stone-700', category: 'organize' },
    { to: '/t/redact-pdf', title: 'Redact PDF', description: 'Remove sensitive information.', Icon: FileType2, accentClasses: 'bg-zinc-50 text-zinc-700', category: 'security' },
    { to: '/t/crop-pdf', title: 'Crop PDF', description: 'Crop margins or specific areas.', Icon: FileType2, accentClasses: 'bg-slate-50 text-slate-700', category: 'edit' },
  ]

  const categories = {
    all: { title: 'All Tools', description: 'Complete collection of file conversion tools' },
    convert: { title: 'Convert Files', description: 'Convert between different file formats' },
    organize: { title: 'Organize & Optimize', description: 'Manage and improve your PDFs' },
    edit: { title: 'Edit & Enhance', description: 'Modify and improve your documents' },
    security: { title: 'Security & Protection', description: 'Keep your documents safe' },
  }

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Convert files in seconds with our optimized algorithms',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your files are encrypted and automatically deleted after processing',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Users,
      title: 'No Registration',
      description: 'Start converting immediately without creating an account',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    }
  ]

  // Filter tools based on search and category
  const filteredTools = tools.filter(tool => {
    if (!searchTerm.trim()) {
      // If no search term, only filter by category
      return selectedCategory === 'all' || tool.category === selectedCategory
    }
    
    const searchLower = searchTerm.toLowerCase().trim()
    const titleLower = tool.title.toLowerCase()
    const descriptionLower = tool.description.toLowerCase()
    
    // Check if search term matches title or description
    const matchesSearch = titleLower.includes(searchLower) ||
                         descriptionLower.includes(searchLower) ||
                         // Also check for partial matches (e.g., "word to pdf" matches "Word to PDF")
                         titleLower.replace(/\s+/g, '').includes(searchLower.replace(/\s+/g, ''))
    
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Get tools to display based on selected category
  const getDisplayTools = () => {
    if (selectedCategory === 'all') {
      return filteredTools
    } else {
      return filteredTools.filter(tool => tool.category === selectedCategory)
    }
  }

  const displayTools = getDisplayTools()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading amazing tools...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white via-white to-sky-50 rounded-3xl mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-400/5 to-sky-200/5"></div>
        <div className="relative px-6 py-16 sm:px-12 sm:py-24 lg:py-32 lg:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="h-8 w-8 text-yellow-500 animate-pulse" />
              <span className="text-sm font-medium text-slate-600 bg-white/80 px-3 py-1 rounded-full">
                Professional File Conversion
              </span>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6">
              Convert Files with{' '}
              <span className="bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                Confidence
              </span>
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-xl max-w-3xl mx-auto">
              Transform your documents, images, and PDFs into any format you need. 
              Professional-grade conversion tools with enterprise-level security.
            </p>
            
                         {/* Search Bar */}
             <div className="mt-8 max-w-md mx-auto">
               <div className="relative">
                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                 <input
                   type="text"
                   placeholder="Search for tools..."
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm transition-all duration-300 hover:shadow-md focus:shadow-lg"
                 />
                 {searchTerm && (
                   <button
                     onClick={() => setSearchTerm('')}
                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                   >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                     </svg>
                   </button>
                 )}
               </div>
               {searchTerm && (
                 <div className="mt-2 text-center">
                   <span className="text-sm text-slate-500">
                     {displayTools.length > 0 
                       ? `Found ${displayTools.length} tool${displayTools.length === 1 ? '' : 's'}`
                       : 'No tools found'
                     }
                   </span>
                 </div>
               )}
             </div>
            
            {/* Backend Status Indicator */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                backendStatus === 'connected' ? 'bg-green-500' :
                backendStatus === 'error' ? 'bg-red-500' : 'bg-yellow-500'
              }`}></div>
              <span className="text-sm text-slate-600">
                {backendStatus === 'connected' ? 'Backend Connected' :
                 backendStatus === 'error' ? 'Backend Disconnected' : 'Checking Connection...'}
              </span>
              {backendStatus === 'error' && (
                <Link 
                  to="/test-connection" 
                  className="text-sm text-sky-600 hover:text-sky-800 underline"
                >
                  Test Connection
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="mb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`${feature.bgColor} p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300 hover:scale-105 hover-lift`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <feature.icon className={`h-12 w-12 ${feature.color} mb-4`} />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

             {/* Category Filter */}
       <section className="mb-12">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <div className="flex flex-wrap gap-3 justify-center items-center">
             {Object.entries(categories).map(([key, category]) => {
               const toolCount = key === 'all' 
                 ? tools.length 
                 : tools.filter(tool => tool.category === key).length
               
               return (
                 <button
                   key={key}
                   onClick={() => setSelectedCategory(key)}
                   className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                     selectedCategory === key
                       ? 'bg-blue-600 text-white shadow-lg hover:shadow-xl'
                       : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 hover:border-blue-300'
                   }`}
                 >
                   <span>{category.title}</span>
                   <span className={`px-2 py-0.5 rounded-full text-xs ${
                     selectedCategory === key
                       ? 'bg-white/20 text-white'
                       : 'bg-slate-100 text-slate-600'
                   }`}>
                     {toolCount}
                   </span>
                 </button>
               )
             })}
             
             {/* Reset Filters Button */}
             {(selectedCategory !== 'all' || searchTerm) && (
               <button
                 onClick={() => {
                   setSelectedCategory('all')
                   setSearchTerm('')
                 }}
                 className="px-4 py-2 rounded-full text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200 transition-all duration-300 hover:scale-105 flex items-center gap-2"
               >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                 </svg>
                 Reset
               </button>
             )}
           </div>
         </div>
       </section>

      {/* Tools Grid */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        {displayTools.length === 0 ? (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No tools found</h3>
            <p className="text-slate-600">Try adjusting your search or category filter</p>
          </div>
        ) : (
          <section className="mt-16">
                         {/* Section Header */}
            <div className="text-center mb-12">
               <div className="flex items-center justify-center gap-3 mb-4">
                 <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                   {searchTerm 
                     ? `Search Results for "${searchTerm}"`
                     : selectedCategory === 'all' 
                       ? 'All Tools' 
                       : categories[selectedCategory].title
                   }
                 </h2>
                 <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                   {displayTools.length} {displayTools.length === 1 ? 'tool' : 'tools'}
                 </span>
               </div>
               <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                 {searchTerm 
                   ? `Search results for "${searchTerm}"`
                   : selectedCategory === 'all' 
                     ? 'Complete collection of file conversion tools' 
                     : categories[selectedCategory].description
                 }
               </p>
            </div>
            
            {/* Tools Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {displayTools.map((tool, toolIndex) => (
                <div 
                  key={tool.title} 
                  className="animate-fade-in hover:scale-105 transition-all duration-300"
                  style={{ animationDelay: `${toolIndex * 50}ms` }}
                >
                  <ToolCard {...tool} />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      
    </div>
  )
}


