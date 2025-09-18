import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'

import { cn } from '../lib/cn'

export const ConverterAccordion = AccordionPrimitive.Root

export const ConverterAccordionItem = React.forwardRef(function ConverterAccordionItem(
  { className, ...props },
  ref
) {
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn('fc-accordion__item')}
      {...props}
    />
  )
})

export const ConverterAccordionTrigger = React.forwardRef(function ConverterAccordionTrigger(
  { className, children, ...props },
  ref
) {
  return (
    <AccordionPrimitive.Header className="fc-accordion__header">
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn('fc-accordion__trigger', className)}
        {...props}
      >
        <span className="fc-accordion__label">{children}</span>
        <ChevronDown className="fc-accordion__chevron" aria-hidden />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
})

export const ConverterAccordionContent = React.forwardRef(function ConverterAccordionContent(
  { className, children, ...props },
  ref
) {
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className={cn('fc-accordion__content', className)}
      {...props}
    >
      <div className="fc-accordion__content-inner">{children}</div>
    </AccordionPrimitive.Content>
  )
})


