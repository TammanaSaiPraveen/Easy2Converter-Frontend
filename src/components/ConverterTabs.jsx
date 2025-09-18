import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '../lib/cn'

export const ConverterTabs = TabsPrimitive.Root

export const ConverterTabsList = React.forwardRef(function ConverterTabsList({ className, ...props }, ref) {
  return <TabsPrimitive.List ref={ref} className={cn('fc-tabs__list', className)} {...props} />
})

export const ConverterTabsTrigger = React.forwardRef(function ConverterTabsTrigger({ className, ...props }, ref) {
  return <TabsPrimitive.Trigger ref={ref} className={cn('fc-tabs__trigger', className)} {...props} />
})

export const ConverterTabsContent = React.forwardRef(function ConverterTabsContent({ className, ...props }, ref) {
  return <TabsPrimitive.Content ref={ref} className={cn('fc-tabs__content', className)} {...props} />
})


