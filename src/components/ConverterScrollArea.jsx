import * as React from 'react'
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area'
import { cn } from '../lib/cn'

export const ConverterScrollArea = React.forwardRef(function ConverterScrollArea({ className, children, ...props }, ref) {
  return (
    <ScrollAreaPrimitive.Root ref={ref} className={cn('fc-scroll', className)} {...props}>
      <ScrollAreaPrimitive.Viewport className="fc-scroll__viewport">{children}</ScrollAreaPrimitive.Viewport>
      <ConverterScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
})

export const ConverterScrollBar = React.forwardRef(function ConverterScrollBar({ className, orientation = 'vertical', ...props }, ref) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar ref={ref} orientation={orientation} className={cn('fc-scroll__bar', orientation === 'vertical' ? 'fc-scroll__bar--y' : 'fc-scroll__bar--x', className)} {...props}>
      <ScrollAreaPrimitive.ScrollAreaThumb className="fc-scroll__thumb" />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
})


