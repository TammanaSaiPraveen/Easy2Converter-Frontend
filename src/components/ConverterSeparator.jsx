import * as React from 'react'
import * as SeparatorPrimitive from '@radix-ui/react-separator'
import { cn } from '../lib/cn'

export const ConverterSeparator = React.forwardRef(function ConverterSeparator({ className, orientation = 'horizontal', decorative = true, ...props }, ref) {
  return (
    <SeparatorPrimitive.Root ref={ref} decorative={decorative} orientation={orientation} className={cn('fc-separator', orientation === 'horizontal' ? 'fc-separator--h' : 'fc-separator--v', className)} {...props} />
  )
})


