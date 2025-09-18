import * as React from 'react'
import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cn } from '../lib/cn'

export const ConverterToggle = React.forwardRef(function ConverterToggle({ className, ...props }, ref) {
  return <TogglePrimitive.Root ref={ref} className={cn('fc-toggle', className)} {...props} />
})


