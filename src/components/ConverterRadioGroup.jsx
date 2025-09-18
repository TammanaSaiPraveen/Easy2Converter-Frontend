import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { Circle } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterRadioGroup = React.forwardRef(function ConverterRadioGroup({ className, ...props }, ref) {
  return <RadioGroupPrimitive.Root ref={ref} className={cn('fc-rg', className)} {...props} />
})

export const ConverterRadioGroupItem = React.forwardRef(function ConverterRadioGroupItem({ className, ...props }, ref) {
  return (
    <RadioGroupPrimitive.Item ref={ref} className={cn('fc-rg__item', className)} {...props}>
      <RadioGroupPrimitive.Indicator className="fc-rg__indicator">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
})


