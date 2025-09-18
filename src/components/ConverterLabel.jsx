import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '../lib/cn'

export const ConverterLabel = React.forwardRef(function ConverterLabel({ className, ...props }, ref) {
  return <LabelPrimitive.Root ref={ref} className={cn('fc-label', className)} {...props} />
})


