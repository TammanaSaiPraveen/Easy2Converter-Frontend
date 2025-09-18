import { useState } from 'react'
import { Eye, Download, FileText, FileImage, FileArchive, File } from 'lucide-react'
import { buildApiUrl } from '../config/api.js'

export default function FileActions({ file, onView, onDownload }) {
  const [isLoading, setIsLoading] = useState(false)

  const getFileIcon = (category) => {
    switch (category) {
      case 'pdf':
        return <FileText className="h-4 w-4" />
      case 'image':
        return <FileImage className="h-4 w-4" />
      case 'archive':
        return <FileArchive className="h-4 w-4" />
      default:
        return <File className="h-4 w-4" />
    }
  }

  const handleView = async () => {
    if (!file.viewUrl) return
    
    setIsLoading(true)
    try {
      // Open file in new tab for viewing
      const fullViewUrl = file.viewUrl.startsWith('http') ? file.viewUrl : buildApiUrl(file.viewUrl)
      window.open(fullViewUrl, '_blank')
      onView?.(file)
    } catch (error) {
      console.error('Error viewing file:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!file.downloadUrl) return
    
    setIsLoading(true)
    try {
      // Create a temporary link and trigger download
      const fullDownloadUrl = file.downloadUrl.startsWith('http') ? file.downloadUrl : buildApiUrl(file.downloadUrl)
      const link = document.createElement('a')
      link.href = fullDownloadUrl
      link.download = file.filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      onDownload?.(file)
    } catch (error) {
      console.error('Error downloading file:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-md">
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 text-blue-600">
          {getFileIcon(file.category)}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">{file.filename}</h3>
          <p className="text-sm text-slate-600">{file.sizeFormatted}</p>
        </div>
      </div>

      <div className="flex gap-3">
        {file.canView && (
          <button
            onClick={handleView}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <Eye className="h-4 w-4" />
            <span>View</span>
          </button>
        )}
        
        <button
          onClick={handleDownload}
          disabled={isLoading}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          <Download className="h-4 w-4" />
          <span>Download</span>
        </button>
      </div>

      {isLoading && (
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-slate-600">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            Processing...
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-slate-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500">File Type:</span>
            <span className="ml-2 font-medium text-slate-700 capitalize">
              {file.category}
            </span>
          </div>
          <div>
            <span className="text-slate-500">Size:</span>
            <span className="ml-2 font-medium text-slate-700">
              {file.sizeFormatted}
            </span>
          </div>
          {file.processingTime && (
            <div>
              <span className="text-slate-500">Processing Time:</span>
              <span className="ml-2 font-medium text-slate-700">
                {file.processingTime}ms
              </span>
            </div>
          )}
          {file.qualityMode && (
            <div>
              <span className="text-slate-500">Quality Mode:</span>
              <span className="ml-2 font-medium text-green-600">
                High Quality
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 