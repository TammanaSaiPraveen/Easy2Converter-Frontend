import * as React from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'
import { cn } from '../lib/cn'

export const ConverterSlider = React.forwardRef(function ConverterSlider({ className, ...props }, ref) {
  return (
    <SliderPrimitive.Root ref={ref} className={cn('fc-slider', className)} {...props}>
      <SliderPrimitive.Track className="fc-slider__track">
        <SliderPrimitive.Range className="fc-slider__range" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="fc-slider__thumb" />
    </SliderPrimitive.Root>
  )
})


