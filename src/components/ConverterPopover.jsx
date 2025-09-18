import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cn } from '../lib/cn'

export const ConverterPopover = PopoverPrimitive.Root
export const ConverterPopoverTrigger = PopoverPrimitive.Trigger

export const ConverterPopoverContent = React.forwardRef(function ConverterPopoverContent({ className, align = 'center', sideOffset = 4, ...props }, ref) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content ref={ref} align={align} sideOffset={sideOffset} className={cn('fc-popover__content', className)} {...props} />
    </PopoverPrimitive.Portal>
  )
})


