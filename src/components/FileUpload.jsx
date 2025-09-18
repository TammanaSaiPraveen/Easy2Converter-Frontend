import React, { useCallback, useRef, useState } from 'react'
import { FileText, X, FileUp } from 'lucide-react'
import { cn } from '../lib/cn'

// Helper function to format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export default function FileUpload({ onFileSelect, onFilesSelect, acceptedTypes, className, multiple = false }) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [selectedFiles, setSelectedFiles] = useState([])
  const fileInputRef = useRef(null)

  const handleDrag = useCallback((e) => {
    e.preventDefault(); e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true)
    else if (e.type === 'dragleave') setDragActive(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      if (multiple) {
        const filesArr = Array.from(e.dataTransfer.files)
        const next = [...selectedFiles, ...filesArr]
        setSelectedFiles(next)
        onFilesSelect && onFilesSelect(next)
      } else {
      const file = e.dataTransfer.files[0]
      setSelectedFile(file)
        onFileSelect && onFileSelect(file)
      }
    }
  }, [onFileSelect, onFilesSelect, multiple, selectedFiles])

  const handleFileChange = useCallback((e) => {
    if (e.target.files && e.target.files.length) {
      if (multiple) {
        const filesArr = Array.from(e.target.files)
        const next = [...selectedFiles, ...filesArr]
        setSelectedFiles(next)
        onFilesSelect && onFilesSelect(next)
      } else {
      const file = e.target.files[0]
      setSelectedFile(file)
        onFileSelect && onFileSelect(file)
      }
    }
  }, [onFileSelect, onFilesSelect, multiple, selectedFiles])

  const removeFile = useCallback(() => {
    setSelectedFile(null)
    onFileSelect && onFileSelect(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [onFileSelect])

  const removeOne = useCallback((idx) => {
    const next = selectedFiles.filter((_, i) => i !== idx)
    setSelectedFiles(next)
    onFilesSelect && onFilesSelect(next)
    if (next.length === 0 && fileInputRef.current) fileInputRef.current.value = ''
  }, [selectedFiles, onFilesSelect])

  return (
    <div className={cn('w-full', className)}>
      {multiple ? (
        selectedFiles.length === 0 ? (
          <div
            className={cn(
              'border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer transition-colors hover:border-slate-400 hover:bg-slate-50',
              dragActive && 'border-blue-500 bg-blue-50'
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              ref={fileInputRef} 
              type="file" 
              className="hidden" 
              accept={acceptedTypes} 
              onChange={handleFileChange}
              multiple
            />
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-r from-sky-600 to-sky-500 rounded-full flex items-center justify-center shadow-md">
                <FileUp className="w-10 h-10 text-white" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-slate-900">Drop your files here</h3>
                <p className="text-sm text-slate-600">
                  or <span className="text-blue-600 font-medium">browse</span> to choose files
                </p>
              </div>
              <p className="text-xs text-slate-500">
                Supported: {acceptedTypes || 'PDF'}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept={acceptedTypes}
              onChange={handleFileChange}
              multiple
            />
            {selectedFiles.map((f, idx) => (
              <div className="flex items-center justify-between" key={idx}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-sky-600 to-sky-500 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{f.name}</p>
                    <p className="text-sm text-slate-600">{formatFileSize(f.size)}</p>
                  </div>
                </div>
                <button onClick={() => removeOne(idx)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Remove file">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <div className="pt-2">
              <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                Select more files
              </button>
            </div>
          </div>
        )
      ) : !selectedFile ? (
        <div
          className={cn(
            'border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer transition-colors hover:border-slate-400 hover:bg-slate-50',
            dragActive && 'border-blue-500 bg-blue-50'
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            ref={fileInputRef} 
            type="file" 
            className="hidden" 
            accept={acceptedTypes} 
            onChange={handleFileChange} 
            multiple={false}
          />
          <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-r from-sky-600 to-sky-500 rounded-full flex items-center justify-center shadow-md">
              <FileUp className="w-10 h-10 text-white" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-slate-900">Drop your file here</h3>
              <p className="text-sm text-slate-600">
                or <span className="text-blue-600 font-medium">browse</span> to choose a file
              </p>
            </div>
            <p className="text-xs text-slate-500">
              Supported: {acceptedTypes || 'PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, PNG'}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-sky-600 to-sky-500 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-slate-900">{selectedFile.name}</p>
                <p className="text-sm text-slate-600">{formatFileSize(selectedFile.size)}</p>
              </div>
            </div>
            <button
              onClick={removeFile}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Remove file"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}


