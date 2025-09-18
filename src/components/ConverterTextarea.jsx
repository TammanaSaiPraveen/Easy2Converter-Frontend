import * as React from 'react'
import { cn } from '../lib/cn'

export const ConverterTextarea = React.forwardRef(function ConverterTextarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn('fc-textarea', className)} {...props} />
})


