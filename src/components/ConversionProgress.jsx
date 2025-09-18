import React from 'react'
import { CheckCircle, Loader2 } from 'lucide-react'
import { ConverterProgress } from './ConverterProgress'
import { cn } from '../lib/cn'

export function ConversionProgress({ progress, status, className }) {
  if (status === 'idle') return null

  return (
    <div className={cn('fc-card', 'fc-convert__panel', className)}>
      <div className="fc-convert__header">
        {status === 'converting' && (
          <Loader2 className="fc-convert__icon fc-convert__icon--spin" />
        )}
        {status === 'completed' && (
          <CheckCircle className="fc-convert__icon fc-convert__icon--success" />
        )}

        <div>
          <h3 className="fc-convert__title">
            {status === 'converting' && 'Converting your file...'}
            {status === 'completed' && 'Conversion completed!'}
            {status === 'error' && 'Conversion failed'}
          </h3>
          <p className="fc-convert__subtitle">
            {status === 'converting' && 'Please wait while we process your file'}
            {status === 'completed' && 'Your file is ready for download'}
            {status === 'error' && 'Something went wrong during conversion'}
          </p>
        </div>
      </div>

      {status === 'converting' && (
        <div className="fc-convert__progress">
          <ConverterProgress value={progress} />
          <p className="fc-convert__progress-text">{progress}%</p>
        </div>
      )}
    </div>
  )
}


