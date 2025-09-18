import * as React from 'react'
import * as SwitchPrimitives from '@radix-ui/react-switch'
import { cn } from '../lib/cn'

export const ConverterSwitch = React.forwardRef(function ConverterSwitch({ className, ...props }, ref) {
  return (
    <SwitchPrimitives.Root ref={ref} className={cn('fc-switch', className)} {...props}>
      <SwitchPrimitives.Thumb className={cn('fc-switch__thumb')} />
    </SwitchPrimitives.Root>
  )
})


