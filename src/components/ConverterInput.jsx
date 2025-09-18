import * as React from 'react'
import { cn } from '../lib/cn'

export const ConverterInput = React.forwardRef(function ConverterInput({ className, type, ...props }, ref) {
  return (
    <input ref={ref} type={type} className={cn('fc-input', className)} {...props} />
  )
})


