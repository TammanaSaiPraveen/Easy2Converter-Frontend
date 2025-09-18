import * as React from 'react'
import { cn } from '../lib/cn'

export const ConverterCard = React.forwardRef(function ConverterCard({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-card', className)} {...props} />
})

export const ConverterCardHeader = React.forwardRef(function ConverterCardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-card__header', className)} {...props} />
})

export const ConverterCardTitle = React.forwardRef(function ConverterCardTitle({ className, ...props }, ref) {
  return <h3 ref={ref} className={cn('fc-card__title', className)} {...props} />
})

export const ConverterCardDescription = React.forwardRef(function ConverterCardDescription({ className, ...props }, ref) {
  return <p ref={ref} className={cn('fc-card__description', className)} {...props} />
})

export const ConverterCardContent = React.forwardRef(function ConverterCardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-card__content', className)} {...props} />
})

export const ConverterCardFooter = React.forwardRef(function ConverterCardFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-card__footer', className)} {...props} />
})


