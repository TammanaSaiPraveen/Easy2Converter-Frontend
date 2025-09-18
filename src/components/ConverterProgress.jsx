import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '../lib/cn'

export const ConverterProgress = React.forwardRef(function ConverterProgress({ className, value = 0, ...props }, ref) {
  return (
    <ProgressPrimitive.Root ref={ref} className={cn('fc-progress', className)} {...props}>
      <ProgressPrimitive.Indicator className="fc-progress__indicator" style={{ transform: `translateX(-${100 - value}%)` }} />
    </ProgressPrimitive.Root>
  )
})


