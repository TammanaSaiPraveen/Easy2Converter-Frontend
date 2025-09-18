import * as React from 'react'
import { cn } from '../lib/cn'

const VARIANT_TO_CLASSNAME = {
  default: 'fc-inline-alert--default',
  destructive: 'fc-inline-alert--destructive',
}

export const ConverterAlert = React.forwardRef(function ConverterAlert(
  { className, variant = 'default', role = 'alert', ...props },
  ref
) {
  return (
    <div
      ref={ref}
      role={role}
      className={cn('fc-inline-alert', VARIANT_TO_CLASSNAME[variant], className)}
      {...props}
    />
  )
})

export const ConverterAlertTitle = React.forwardRef(function ConverterAlertTitle(
  { className, ...props },
  ref
) {
  return (
    <h5
      ref={ref}
      className={cn('fc-inline-alert__title', className)}
      {...props}
    />
  )
})

export const ConverterAlertDescription = React.forwardRef(function ConverterAlertDescription(
  { className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('fc-inline-alert__description', className)}
      {...props}
    />
  )
})


