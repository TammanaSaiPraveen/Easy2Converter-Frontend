import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Play, Clock, Users, BookOpen, FileText, Video, Download, ExternalLink, ChevronRight, Star, Eye } from 'lucide-react'
// Video import with proper file naming
import tutorialVideo from '../assets/tutorial-video.mp4'

export default function Tutorials() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [playingVideo, setPlayingVideo] = useState(null)
  const [loadingVideo, setLoadingVideo] = useState(null)
  const [videoDurations, setVideoDurations] = useState({})
  const [selectedGuide, setSelectedGuide] = useState(null)
  const [videoStates, setVideoStates] = useState({})



  // Helper function to add new videos easily
  // const addNewVideo = (videoData) => {
  //   // Example usage:
  //   // addNewVideo({
  //   //   id: 9,
  //   //   title: 'New Tutorial Title',
  //   //   category: 'conversions',
  //   //   difficulty: 'intermediate',
  //   //   type: 'video',
  //   //   videoSrc: newVideoFile,
  //   //   description: 'Description here',
  //   //   tags: ['tag1', 'tag2'],
  //   //   instructor: 'Instructor Name'
  //   // })
    
  //   // For now, just log the structure
  //   console.log('To add a new video, update the tutorials array with:', videoData)
  // }

  // Function to validate video file
  // const validateVideo = (videoSrc) => {
  //   if (!videoSrc) return { isValid: false, error: 'No video source' }
    
  //   const video = document.createElement('video')
  //   video.src = videoSrc
    
  //   return new Promise((resolve) => {
  //     video.addEventListener('loadedmetadata', () => {
  //       resolve({ isValid: true, duration: video.duration })
  //     })
      
  //     video.addEventListener('error', () => {
  //       resolve({ isValid: false, error: 'Failed to load video' })
  //     })
      
  //     // Timeout after 5 seconds
  //     setTimeout(() => {
  //       resolve({ isValid: false, error: 'Video loading timeout' })
  //     }, 5000)
  //   })
  // }

  // Function to handle video seeking without stopping playback
  // const handleVideoSeek = (tutorialId, videoElement) => {
  //   if (!videoElement) return
    
  //   // Mark video as seeking
  //   setVideoStates(prev => ({
  //     ...prev,
  //     [tutorialId]: { ...prev[tutorialId], isSeeking: true }
  //   }))
    
  //   // Add a small delay to ensure seeking is detected
  //   setTimeout(() => {
  //     if (videoElement.seeking) {
  //       // Video is still seeking, keep the playing state
  //       setPlayingVideo(tutorialId)
  //     }
  //   }, 50)
  // }

  // Function to get actual video duration
  const getVideoDuration = (videoSrc, tutorialId) => {
    if (!videoSrc || videoDurations[tutorialId]) return videoDurations[tutorialId]
    
    try {
      const video = document.createElement('video')
      video.src = videoSrc
      
      video.addEventListener('loadedmetadata', () => {
        const duration = Math.floor(video.duration)
        const minutes = Math.floor(duration / 60)
        const seconds = duration % 60
        const formattedDuration = `${minutes}:${seconds.toString().padStart(2, '0')}`
        setVideoDurations(prev => ({
          ...prev,
          [tutorialId]: formattedDuration
        }))
      })
      
      video.addEventListener('error', () => {
        console.warn(`Failed to load video duration for tutorial ${tutorialId}`)
        setVideoDurations(prev => ({
          ...prev,
          [tutorialId]: 'Error'
        }))
      })
    } catch (error) {
      console.error('Error getting video duration:', error)
      setVideoDurations(prev => ({
        ...prev,
        [tutorialId]: 'Error'
      }))
    }
  }

  // Add keyboard shortcut to stop videos
  useEffect(() => {
    const handleKeyDown = (event) => {
      try {
        if (event.key === 'Escape' && playingVideo) {
          setPlayingVideo(null)
        }
        
        // Video seeking shortcuts
        if (playingVideo && event.target.tagName !== 'INPUT') {
          const video = document.querySelector(`[data-tutorial-id="${playingVideo}"]`)
          if (video) {
            switch (event.key) {
              case 'ArrowLeft':
                event.preventDefault()
                video.currentTime = Math.max(0, video.currentTime - 10)
                break
              case 'ArrowRight':
                event.preventDefault()
                video.currentTime = Math.min(video.duration, video.currentTime + 10)
                break
              case ' ':
                event.preventDefault()
                if (video.paused) {
                  video.play()
                } else {
                  video.pause()
                }
                break
            }
          }
        }
      } catch (error) {
        console.error('Error handling keyboard event:', error)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [playingVideo])

  // Stop videos when filters change
  useEffect(() => {
    if (playingVideo) {
      setPlayingVideo(null)
    }
  }, [selectedCategory, selectedDifficulty])

  // Load video durations for all videos
  useEffect(() => {
    try {
      tutorials.forEach(tutorial => {
        if (tutorial.videoSrc) {
          getVideoDuration(tutorial.videoSrc, tutorial.id)
        }
      })
    } catch (error) {
      console.error('Error loading video durations:', error)
      setError('Failed to load video durations')
    }
  }, []) // Empty dependency array to run only once

  const categories = [
    { id: 'all', name: 'All Tutorials', icon: BookOpen, count: 24 },
    { id: 'getting-started', name: 'Getting Started', icon: FileText, count: 8 },
    { id: 'conversions', name: 'File Conversions', icon: Download, count: 10 },
    { id: 'advanced', name: 'Advanced Features', icon: Star, count: 4 },
    { id: 'api', name: 'API & Integration', icon: ExternalLink, count: 2 }
  ]

  const difficulties = [
    { id: 'all', name: 'All Levels', count: 24 },
    { id: 'beginner', name: 'Beginner', count: 12 },
    { id: 'intermediate', name: 'Intermediate', count: 8 },
    { id: 'advanced', name: 'Advanced', count: 4 }
  ]

  // Tutorials data - To add new videos:
  // 1. Import your video file at the top: import newVideo from '../assets/your-video.mp4'
  // 2. Add a new object to this array with videoSrc: newVideo
  // 3. The duration will be automatically detected from the video file
  //
  // Example of adding a new video:
  // {
  //   id: 9,
  //   title: 'Your Tutorial Title',
  //   category: 'conversions', // or 'getting-started', 'advanced', 'api'
  //   difficulty: 'beginner', // or 'intermediate', 'advanced'
  //   type: 'video',
  //   videoSrc: newVideo, // Import your video file here
  //   thumbnail: '/api/placeholder/400/225',
  //   description: 'Your tutorial description here.',
  //   tags: ['tag1', 'tag2', 'tag3'],
  //   instructor: 'Your Name',
  //   instructorAvatar: '/api/placeholder/40/40'
  // }
  const tutorials = [
    {
      id: 1,
      title: 'Getting Started with File Converter',
      category: 'getting-started',
      difficulty: 'beginner',
      type: 'video',
      videoSrc: tutorialVideo,
      thumbnail: '/api/placeholder/400/225',
      description: 'Learn the basics of using our file conversion platform, from creating an account to your first conversion.',
      tags: ['basics', 'account', 'first-time'],
      instructor: 'Sarah Johnson',
      instructorAvatar: '/api/placeholder/40/40',
      views: 1247,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Converting Word Documents to PDF',
      category: 'conversions',
      difficulty: 'beginner',
      type: 'video',
      videoSrc: null, // Add your video file here
      thumbnail: '/api/placeholder/400/225',
      description: 'Step-by-step guide to convert Word documents to PDF while preserving formatting and layout.',
      tags: ['word', 'pdf', 'formatting'],
      instructor: 'Mike Chen',
      instructorAvatar: '/api/placeholder/40/40',
      views: 892,
      rating: 4.6
    },
    {
      id: 3,
      title: 'Batch File Conversion Guide',
      category: 'conversions',
      difficulty: 'intermediate',
      type: 'video',
      videoSrc: null, // Add your video file here
      thumbnail: '/api/placeholder/400/225',
      description: 'Learn how to convert multiple files at once using our batch processing feature.',
      tags: ['batch', 'multiple', 'efficiency'],
      instructor: 'Emily Rodriguez',
      instructorAvatar: '/api/placeholder/40/40',
      views: 567,
      rating: 4.7
    },
    {
      id: 4,
      title: 'Advanced PDF Editing Techniques',
      category: 'advanced',
      difficulty: 'advanced',
      type: 'video',
      videoSrc: null, // Add your video file here
      thumbnail: '/api/placeholder/400/225',
      description: 'Master advanced PDF editing features including watermarking, page manipulation, and security settings.',
      tags: ['pdf', 'editing', 'advanced'],
      instructor: 'David Kim',
      instructorAvatar: '/api/placeholder/40/40',
      views: 423,
      rating: 4.9
    },
    {
      id: 5,
      title: 'API Integration for Developers',
      category: 'api',
      difficulty: 'advanced',
      type: 'guide',
      videoSrc: null, // This is a guide, not a video
      thumbnail: '/api/placeholder/400/225',
      description: 'Comprehensive guide to integrating our file conversion services into your applications using our REST API.',
      tags: ['api', 'development', 'integration'],
      instructor: 'Alex Thompson',
      instructorAvatar: '/api/placeholder/40/40',
      views: 156,
      rating: 4.8,
      guideContent: {
        overview: 'Learn how to integrate our file conversion services into your applications using our comprehensive REST API.',
        sections: [
          {
            title: 'Getting Started',
            content: 'Our API provides RESTful endpoints for converting files between various formats. Start by obtaining your API key from the dashboard.',
            steps: [
              'Sign up for a developer account',
              'Generate your API key from the dashboard',
              'Review the API documentation',
              'Test with our sandbox environment'
            ]
          },
          {
            title: 'Authentication',
            content: 'All API requests require authentication using your API key in the Authorization header.',
            steps: [
              'Include API key in Authorization header: Bearer YOUR_API_KEY',
              'Keep your API key secure and never expose it in client-side code',
              'Rotate your API key regularly for security'
            ]
          },
          {
            title: 'File Conversion Endpoints',
            content: 'Use our conversion endpoints to transform files between supported formats.',
            steps: [
              'POST /api/v1/convert - Convert single file',
              'POST /api/v1/convert/batch - Convert multiple files',
              'GET /api/v1/convert/{id}/status - Check conversion status',
              'GET /api/v1/convert/{id}/download - Download converted file'
            ]
          },
          {
            title: 'Error Handling',
            content: 'Implement proper error handling for API responses and rate limiting.',
            steps: [
              'Check HTTP status codes for success/error responses',
              'Handle rate limiting with exponential backoff',
              'Log errors for debugging and monitoring',
              'Implement retry logic for transient failures'
            ]
          }
        ],
        codeExamples: [
          {
            language: 'JavaScript',
            title: 'Basic File Conversion',
            code: `const response = await fetch('/api/v1/convert', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    file: fileData,
    fromFormat: 'pdf',
    toFormat: 'docx'
  })
});`
          },
          {
            language: 'Python',
            title: 'Python Example',
            code: `import requests

response = requests.post(
    'https://api.fileconverter.com/v1/convert',
    headers={'Authorization': 'Bearer YOUR_API_KEY'},
    json={'fromFormat': 'pdf', 'toFormat': 'docx'},
    files={'file': open('document.pdf', 'rb')}
)`
          }
        ]
      }
    },
    {
      id: 6,
      title: 'Mobile File Conversion Tips',
      category: 'getting-started',
      difficulty: 'beginner',
      type: 'video',
      videoSrc: null, // Add your video file here
      thumbnail: '/api/placeholder/400/225',
      description: 'Optimize your file conversion experience on mobile devices with these helpful tips and tricks.',
      tags: ['mobile', 'tips', 'optimization'],
      instructor: 'Lisa Wang',
      instructorAvatar: '/api/placeholder/40/40',
      views: 734,
      rating: 4.5
    },
    {
      id: 7,
      title: 'OCR Text Extraction from Scanned PDFs',
      category: 'advanced',
      difficulty: 'intermediate',
      type: 'video',
      videoSrc: null, // Add your video file here
      thumbnail: '/api/placeholder/400/225',
      description: 'Learn how to extract text from scanned documents using our OCR technology.',
      tags: ['ocr', 'scanned', 'text extraction'],
      instructor: 'Robert Davis',
      instructorAvatar: '/api/placeholder/40/40',
      views: 298,
      rating: 4.7
    },
    {
      id: 8,
      title: 'File Format Compatibility Guide',
      category: 'conversions',
      difficulty: 'intermediate',
      type: 'guide',
      videoSrc: null, // This is a guide, not a video
      thumbnail: '/api/placeholder/40/40',
      description: 'Understand which file formats are compatible and how to choose the best output format for your needs.',
      tags: ['formats', 'compatibility', 'best practices'],
      instructor: 'Jennifer Lee',
      instructorAvatar: '/api/placeholder/40/40',
      views: 445,
      rating: 4.6,
      guideContent: {
        overview: 'Master file format compatibility to ensure successful conversions and optimal output quality.',
        sections: [
          {
            title: 'Document Formats',
            content: 'Understand the compatibility between different document formats and their use cases.',
            steps: [
              'PDF to Word: Best for editable documents, preserves most formatting',
              'Word to PDF: Ideal for sharing and printing, maintains layout',
              'PowerPoint to PDF: Perfect for presentations and archiving',
              'Excel to PDF: Great for reports and sharing data tables'
            ]
          },
          {
            title: 'Image Formats',
            content: 'Choose the right image format based on your needs and quality requirements.',
            steps: [
              'JPEG: Best for photographs and web use (lossy compression)',
              'PNG: Ideal for graphics with transparency (lossless)',
              'TIFF: High quality for printing and archiving',
              'WebP: Modern format for web optimization'
            ]
          },
          {
            title: 'Audio & Video Formats',
            content: 'Select appropriate audio and video formats for different platforms and devices.',
            steps: [
              'MP4: Universal video format, great compatibility',
              'MP3: Standard audio format, widely supported',
              'WAV: Uncompressed audio, best quality',
              'AVI: Legacy video format, limited compatibility'
            ]
          },
          {
            title: 'Best Practices',
            content: 'Follow these guidelines to ensure successful file conversions.',
            steps: [
              'Always backup original files before conversion',
              'Choose output format based on intended use',
              'Consider file size and quality trade-offs',
              'Test converted files on target devices/platforms'
            ]
          }
        ],
        compatibilityMatrix: {
          title: 'Format Compatibility Matrix',
          data: [
            { from: 'PDF', to: ['Word', 'PowerPoint', 'Text', 'HTML'], quality: 'High' },
            { from: 'Word', to: ['PDF', 'HTML', 'Text', 'RTF'], quality: 'High' },
            { from: 'PowerPoint', to: ['PDF', 'HTML', 'Images'], quality: 'High' },
            { from: 'Excel', to: ['PDF', 'CSV', 'HTML'], quality: 'High' }
          ]
        }
      }
    }
  ]

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || tutorial.difficulty === selectedDifficulty
    return matchesCategory && matchesDifficulty
  })

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId)
    return category ? category.icon : BookOpen
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // const getTypeIcon = (type) => {
  //   return type === 'video' ? <Video className="h-4 w-4" /> : <FileText className="h-4 w-4" />
  // }

  // Add error boundary for better error handling
  const [error, setError] = useState(null)

  // Handle any errors that might occur
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
          <p className="text-slate-600 mb-4">There was an error loading the tutorials page.</p>
          <button 
            onClick={() => setError(null)} 
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-slate-900 mb-4">
                Tutorials & Learning Resources
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Master file conversion with our comprehensive video tutorials, step-by-step guides, and expert tips.
                From beginner basics to advanced techniques, we've got you covered.
              </p>
            </div>
          </div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-8">
          {/* Category Filters */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Categories</h3>
            <div className="flex flex-wrap gap-3">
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

          {/* Difficulty Filters */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Difficulty Level</h3>
            <div className="flex flex-wrap gap-3">
              {difficulties.map((difficulty) => (
                <button
                  key={difficulty.id}
                  onClick={() => setSelectedDifficulty(difficulty.id)}
                  className={`px-4 py-2 rounded-lg border transition-all duration-200 ${
                    selectedDifficulty === difficulty.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-medium">{difficulty.name}</span>
                  <span className="text-xs bg-slate-200 text-slate-600 px-2 py-1 rounded-full ml-2">
                    {difficulty.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tutorials Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              {filteredTutorials.length} Tutorials Available
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span>Showing {filteredTutorials.length} of {tutorials.length}</span>
            </div>
          </div>

          {filteredTutorials.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No tutorials found</h3>
              <p className="text-slate-600 mb-4">
                Try adjusting your filters or browse all tutorials.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedDifficulty('all')
                }}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear filters and show all tutorials
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTutorials.map((tutorial) => {
                const Icon = getCategoryIcon(tutorial.category)
                return (
                  <div
                    key={tutorial.id}
                    data-tutorial-id={tutorial.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-200"
                  >
                                         {/* Thumbnail */}
                     <div className="relative">
                       {tutorial.videoSrc ? (
                         playingVideo === tutorial.id ? (
                           // Video is playing - show video player
                           <div className="w-full h-48 bg-slate-200 rounded-t-xl overflow-hidden relative">
                             {tutorial.videoSrc && (
                               <video
                                 ref={(el) => {
                                   if (el) {
                                     // Store video element reference for better control
                                     el.dataset.tutorialId = tutorial.id
                                   }
                                 }}
                                 src={tutorial.videoSrc}
                                 controls
                                 className="w-full h-full object-cover"
                                 autoPlay
                                 onError={(e) => {
                                   console.error('Video error:', e)
                                   setPlayingVideo(null)
                                 }}
                                 onEnded={() => setPlayingVideo(null)}
                               onPause={(e) => {
                                 const video = e.target
                                 // Only stop if it's not seeking and actually paused
                                 if (!video.seeking && video.paused && !video.ended) {
                                   // Small delay to ensure it's not a seek operation
                                   setTimeout(() => {
                                     if (!video.seeking && video.paused) {
                                       setPlayingVideo(null)
                                     }
                                   }, 200)
                                 }
                               }}
                               onSeeking={() => {
                                 // Video is seeking - keep playing state active
                                 setPlayingVideo(tutorial.id)
                               }}
                               onSeeked={() => {
                                 // Video finished seeking - ensure it's still playing
                                 const video = e.target
                                 if (video && !video.paused && playingVideo === tutorial.id) {
                                   // Video is still playing after seeking, keep state
                                   setPlayingVideo(tutorial.id)
                                 }
                               }}
                               onPlay={() => {
                                 // Video started playing - update state
                                 setPlayingVideo(tutorial.id)
                               }}
                               onTimeUpdate={(e) => {
                                 // Track current time for better state management
                                 setVideoStates(prev => ({
                                   ...prev,
                                   [tutorial.id]: { 
                                     ...prev[tutorial.id], 
                                     currentTime: e.target.currentTime,
                                     duration: e.target.duration
                                   }
                                 }))
                               }}
                             />
                             )}
                             <button
                               onClick={() => setPlayingVideo(null)}
                               className="absolute top-2 right-2 w-6 h-6 bg-black bg-opacity-75 text-white rounded-full flex items-center justify-center hover:bg-opacity-90 transition-all duration-200 text-xs"
                               title="Close video"
                             >
                               ×
                             </button>
                             <div className="absolute top-2 left-2 bg-green-500 text-white rounded-full text-xs font-medium">
                               Now Playing
                             </div>
                             {/* Seeking indicator */}
                             {videoStates[tutorial.id]?.isSeeking && (
                               <div className="absolute top-2 left-32 bg-blue-500 text-white rounded-full text-xs font-medium px-2 py-1">
                                 Seeking...
                               </div>
                             )}
                           </div>
                         ) : (
                           // Video is not playing - show clickable placeholder
                           <div 
                             className="w-full h-48 bg-slate-200 flex items-center justify-center cursor-pointer group hover:bg-slate-300 transition-colors duration-200" 
                             onClick={() => {
                               // Stop any other playing video first
                               if (playingVideo && playingVideo !== tutorial.id) {
                                 setPlayingVideo(null)
                                 // Small delay to ensure smooth transition
                                 setTimeout(() => {
                                   setLoadingVideo(tutorial.id)
                                   setPlayingVideo(tutorial.id)
                                   setLoadingVideo(null)
                                   // Scroll to the video smoothly
                                   document.querySelector(`[data-tutorial-id="${tutorial.id}"]`)?.scrollIntoView({
                                     behavior: 'smooth',
                                     block: 'center'
                                   })
                                 }, 100)
                               } else {
                                 setLoadingVideo(tutorial.id)
                                 setPlayingVideo(tutorial.id)
                                 setLoadingVideo(null)
                                 // Scroll to the video smoothly
                                 document.querySelector(`[data-tutorial-id="${tutorial.id}"]`)?.scrollIntoView({
                                   behavior: 'smooth',
                                   block: 'center'
                                 })
                               }
                             }}
                           >
                             <div className="text-center group-hover:scale-110 transition-transform duration-200">
                               {loadingVideo === tutorial.id ? (
                                 <>
                                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-400 mx-auto mb-2"></div>
                                   <p className="text-sm text-slate-500">Loading...</p>
                                 </>
                               ) : (
                                 <>
                                   <Play className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                                   <p className="text-sm text-slate-500">Click to Play Video</p>
                                 </>
                               )}
                             </div>
                           </div>
                         )
                       ) : (
                         // No video source - show static placeholder
                         <div className="w-full h-48 bg-slate-200 flex items-center justify-center">
                           <div className="text-center">
                             <Play className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                             <p className="text-sm text-slate-500">Video Preview</p>
                           </div>
                         </div>
                       )}
                       
                       <div className="absolute top-3 right-3">
                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                           {tutorial.difficulty.charAt(0).toUpperCase() + tutorial.difficulty.slice(1)}
                         </span>
                       </div>
                       <div className="absolute bottom-3 left-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                         {tutorial.type === 'video' ? (
                           <div className="flex items-center gap-1">
                             <Play className="h-3 w-3" />
                             {tutorial.videoSrc ? 
                                (videoDurations[tutorial.id] || 'Loading...') : 
                                'No video'
                              }
                           </div>
                         ) : (
                           <div className="flex items-center gap-1">
                             <FileText className="h-4 w-4" />
                             Guide
                           </div>
                         )}
                       </div>
                     </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className="h-4 w-4 text-slate-500" />
                        <span className="text-sm text-slate-500 capitalize">{tutorial.category.replace('-', ' ')}</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                        {tutorial.title}
                      </h3>
                      
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                        {tutorial.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {tutorial.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-slate-100 text-slate-600 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Instructor and Stats */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-slate-600">
                              {tutorial.instructor.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <span className="text-sm text-slate-600">{tutorial.instructor}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {tutorial.views}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            {tutorial.rating}
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => {
                          if (tutorial.type === 'guide' && tutorial.guideContent) {
                            setSelectedGuide(tutorial)
                          } else if (tutorial.videoSrc) {
                            if (playingVideo === tutorial.id) {
                              // If this video is already playing, stop it
                              setPlayingVideo(null)
                            } else {
                              // Stop any other playing video first
                              if (playingVideo && playingVideo !== tutorial.id) {
                                setPlayingVideo(null)
                                // Small delay to ensure smooth transition
                                setTimeout(() => {
                                  setLoadingVideo(tutorial.id)
                                  setPlayingVideo(tutorial.id)
                                  setLoadingVideo(null)
                                  // Scroll to the video smoothly
                                  document.querySelector(`[data-tutorial-id="${tutorial.id}"]`)?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'center'
                                  })
                                }, 100)
                              } else {
                                setLoadingVideo(tutorial.id)
                                setPlayingVideo(tutorial.id)
                                setLoadingVideo(null)
                                // Scroll to the video smoothly
                                document.querySelector(`[data-tutorial-id="${tutorial.id}"]`)?.scrollIntoView({
                                  behavior: 'smooth',
                                  block: 'center'
                                })
                              }
                            }
                          }
                        }}
                        disabled={!tutorial.videoSrc && !tutorial.guideContent}
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 font-medium ${
                          tutorial.type === 'guide' && tutorial.guideContent
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : tutorial.videoSrc 
                              ? playingVideo === tutorial.id
                                ? 'bg-red-600 text-white hover:bg-red-700'
                                : loadingVideo === tutorial.id
                                  ? 'bg-blue-400 text-white cursor-wait'
                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {tutorial.type === 'guide' ? 
                          (tutorial.guideContent ? 'Read Guide' : 'Guide Not Available') :
                          (tutorial.videoSrc ? 
                            (loadingVideo === tutorial.id ? 'Loading...' :
                              playingVideo === tutorial.id ? 'Stop Video' : 'Watch Tutorial') : 
                            'No Video Available'
                          )
                        }
                        {tutorial.type === 'guide' ? (
                          <BookOpen className="h-4 w-4" />
                        ) : loadingVideo === tutorial.id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : playingVideo === tutorial.id ? (
                          <span className="text-xs">⏹</span>
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Featured Learning Paths */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Learning Paths
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Follow our structured learning paths to master file conversion step by step
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Beginner Path</h3>
              <p className="text-slate-600 text-sm mb-4">
                Start from the basics and build a solid foundation in file conversion.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>6 tutorials</span>
                <span>~45 min</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Download className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Conversion Master</h3>
              <p className="text-slate-600 text-sm mb-4">
                Master all file conversion techniques and advanced features.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>8 tutorials</span>
                <span>~90 min</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <ExternalLink className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Developer Track</h3>
              <p className="text-slate-600 text-sm mb-4">
                Learn API integration and build applications with our services.
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>4 tutorials</span>
                <span>~60 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Need More Help?
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team and community are here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/help"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                <BookOpen className="h-4 w-4" />
                Help Center
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-200 font-medium"
              >
                <ExternalLink className="h-4 w-4" />
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Guide Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{selectedGuide.title}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedGuide.difficulty)}`}>
                        {selectedGuide.difficulty.charAt(0).toUpperCase() + selectedGuide.difficulty.slice(1)}
                      </span>
                      <span className="text-sm text-slate-500">•</span>
                      <span className="text-sm text-slate-500 capitalize">{selectedGuide.category.replace('-', ' ')}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedGuide(null)}
                  className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors"
                >
                  ×
                </button>
              </div>
              <p className="text-slate-600">{selectedGuide.guideContent.overview}</p>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Guide Sections */}
              <div className="space-y-8">
                {selectedGuide.guideContent.sections.map((section, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-6">
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{section.title}</h3>
                    <p className="text-slate-600 mb-4">{section.content}</p>
                    <div className="space-y-2">
                      {section.steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                            {stepIndex + 1}
                          </div>
                          <p className="text-slate-700">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Code Examples */}
                {selectedGuide.guideContent.codeExamples && (
                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-xl font-semibold text-slate-900 mb-4">Code Examples</h3>
                    <div className="space-y-4">
                      {selectedGuide.guideContent.codeExamples.map((example, index) => (
                        <div key={index} className="bg-slate-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-slate-900">{example.title}</h4>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                              {example.language}
                            </span>
                          </div>
                          <pre className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
                            <code>{example.code}</code>
                          </pre>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Compatibility Matrix */}
                {selectedGuide.guideContent.compatibilityMatrix && (
                  <div className="border-l-4 border-purple-500 pl-6">
                    <h3 className="text-xl font-semibold text-slate-900 mb-4">
                      {selectedGuide.guideContent.compatibilityMatrix.title}
                    </h3>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div className="font-medium text-slate-900">From Format</div>
                        <div className="font-medium text-slate-900">To Formats</div>
                        <div className="font-medium text-slate-900">Quality</div>
                        <div className="font-medium text-slate-900">Notes</div>
                        {selectedGuide.guideContent.compatibilityMatrix.data.map((row, index) => (
                          <React.Fragment key={index}>
                            <div className="font-medium text-slate-700">{row.from}</div>
                            <div className="text-slate-600">{row.to.join(', ')}</div>
                            <div className="text-slate-600">{row.quality}</div>
                            <div className="text-slate-600">High compatibility</div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-slate-600">
                        {selectedGuide.instructor.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{selectedGuide.instructor}</p>
                      <p className="text-sm text-slate-500">Guide Author</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedGuide(null)}
                    className="px-6 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    Close Guide
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
