import { useState, useEffect } from 'react'
import { X, Download, Maximize2, Minimize2 } from 'lucide-react'
import { buildApiUrl } from '../config/api.js'

export default function FileViewer({ file, isOpen, onClose, onDownload }) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true)
      setError(null)
    }
  }, [isOpen, file])

  const handleLoad = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    setIsLoading(false)
    setError('Failed to load file for preview')
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const renderViewer = () => {
    if (!file || !file.viewUrl) return null

    const fileExtension = file.filename.split('.').pop()?.toLowerCase()
    const fullViewUrl = file.viewUrl.startsWith('http') ? file.viewUrl : buildApiUrl(file.viewUrl)

    switch (fileExtension) {
      case 'pdf':
        return (
          <iframe
            src={fullViewUrl}
            className="w-full h-full border-0"
            onLoad={handleLoad}
            onError={handleError}
            title={file.filename}
          />
        )
      
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return (
          <img
            src={fullViewUrl}
            alt={file.filename}
            className="max-w-full max-h-full object-contain"
            onLoad={handleLoad}
            onError={handleError}
          />
        )
      
      case 'txt':
      case 'html':
        return (
          <iframe
            src={fullViewUrl}
            className="w-full h-full border-0"
            onLoad={handleLoad}
            onError={handleError}
            title={file.filename}
          />
        )
      
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-slate-600 mb-4">Preview not available for this file type</p>
              <button
                onClick={onDownload}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Download to view
              </button>
            </div>
          </div>
        )
    }
  }

  if (!isOpen) return null

  return (
    <div className={`fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4 ${isFullscreen ? '' : ''}`}>
      <div className={`bg-white rounded-xl shadow-2xl flex flex-col ${isFullscreen ? 'w-full h-full' : 'w-11/12 h-5/6 max-w-6xl'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-slate-900 truncate">{file?.filename}</h3>
            <span className="text-sm text-slate-500">({file?.sizeFormatted})</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            
            <button
              onClick={onDownload}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              title="Download file"
            >
              <Download className="h-4 w-4" />
            </button>
            
            <button
              onClick={onClose}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              title="Close viewer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 relative bg-slate-50">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-slate-600">Loading preview...</p>
              </div>
            </div>
          )}
          
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
              <div className="text-center">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                  onClick={onDownload}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Download file
                </button>
              </div>
            </div>
          )}
          
          <div className="w-full h-full p-4">
            {renderViewer()}
          </div>
        </div>
      </div>
    </div>
  )
} 