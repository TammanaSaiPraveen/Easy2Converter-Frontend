import React from 'react'
import { cn } from '../lib/cn'

export function ConverterSkeleton({ className, ...props }) {
  return <div className={cn('fc-skeleton', className)} {...props} />
}


