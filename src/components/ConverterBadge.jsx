import React from 'react'
import { cn } from '../lib/cn'

const VARIANT_TO_CLASSNAME = {
  default: 'fc-badge--default',
  secondary: 'fc-badge--secondary',
  destructive: 'fc-badge--destructive',
  outline: 'fc-badge--outline',
}

export function ConverterBadge({ className, variant = 'default', ...props }) {
  return (
    <div
      className={cn('fc-badge', VARIANT_TO_CLASSNAME[variant] || VARIANT_TO_CLASSNAME.default, className)}
      {...props}
    />
  )
}


