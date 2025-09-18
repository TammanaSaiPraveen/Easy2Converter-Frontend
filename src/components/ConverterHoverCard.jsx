import * as React from 'react'
import * as HoverCardPrimitive from '@radix-ui/react-hover-card'
import { cn } from '../lib/cn'

export const ConverterHoverCard = HoverCardPrimitive.Root
export const ConverterHoverCardTrigger = HoverCardPrimitive.Trigger

export const ConverterHoverCardContent = React.forwardRef(function ConverterHoverCardContent({ className, align = 'center', sideOffset = 4, ...props }, ref) {
  return (
    <HoverCardPrimitive.Content ref={ref} align={align} sideOffset={sideOffset} className={cn('fc-hc__content', className)} {...props} />
  )
})


