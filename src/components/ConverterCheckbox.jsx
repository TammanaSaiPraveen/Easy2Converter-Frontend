import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Check } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterCheckbox = React.forwardRef(function ConverterCheckbox({ className, ...props }, ref) {
  return (
    <CheckboxPrimitive.Root ref={ref} className={cn('fc-checkbox', className)} {...props}>
      <CheckboxPrimitive.Indicator className={cn('fc-checkbox__indicator')}>
        <Check className="h-4 w-4" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
})


