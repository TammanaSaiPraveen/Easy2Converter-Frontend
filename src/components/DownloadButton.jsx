import React from 'react'
import { ConverterButton } from './ConverterButton'
import { Download, RefreshCw } from 'lucide-react'
import { cn } from '../lib/cn'

export default function DownloadButton({ onDownload, onStartOver, isVisible, fileName, className }) {
  if (!isVisible) return null
  return (
    <div className={cn('fc-card', className)}>
      <div className="text-center fc-space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full fc-gradient-primary flex items-center justify-center">
          <Download className="w-8 h-8 text-white" />
        </div>
        <div className="fc-space-y-2">
          <h3 className="text-lg font-semibold">File Ready!</h3>
          {fileName && <p className="text-sm fc-text-muted">{fileName}</p>}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <ConverterButton onClick={onDownload} className="fc-gradient-primary fc-btn--default">
            <Download className="w-4 h-4" />
            <span>Download File</span>
          </ConverterButton>
          <ConverterButton variant="outline" onClick={onStartOver}>
            <RefreshCw className="w-4 h-4" />
            <span>Convert Another</span>
          </ConverterButton>
        </div>
      </div>
    </div>
  )
}


