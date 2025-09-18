import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { cn } from '../lib/cn'

export const ConverterTooltipProvider = TooltipPrimitive.Provider
export const ConverterTooltip = TooltipPrimitive.Root
export const ConverterTooltipTrigger = TooltipPrimitive.Trigger

export const ConverterTooltipContent = React.forwardRef(function ConverterTooltipContent({ className, sideOffset = 4, ...props }, ref) {
  return <TooltipPrimitive.Content ref={ref} sideOffset={sideOffset} className={cn('fc-tooltip__content', className)} {...props} />
})


