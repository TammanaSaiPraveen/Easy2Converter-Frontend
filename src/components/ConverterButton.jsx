import React from 'react'
import { cn } from '../lib/cn'

const VARIANT_TO_CLASSNAME = {
  default: 'fc-btn--default',
  destructive: 'fc-btn--destructive',
  outline: 'fc-btn--outline',
  secondary: 'fc-btn--secondary',
  ghost: 'fc-btn--ghost',
  link: 'fc-btn--link',
}

const SIZE_TO_CLASSNAME = {
  default: 'fc-btn--size-default',
  sm: 'fc-btn--size-sm',
  lg: 'fc-btn--size-lg',
  icon: 'fc-btn--size-icon',
}

export const ConverterButton = React.forwardRef(function ConverterButton(
  { className, variant = 'default', size = 'default', asChild = false, ...props },
  ref
) {
  const Comp = asChild ? 'span' : 'button'
  return (
    <Comp
      ref={ref}
      className={cn(
        'fc-btn',
        VARIANT_TO_CLASSNAME[variant] || VARIANT_TO_CLASSNAME.default,
        SIZE_TO_CLASSNAME[size] || SIZE_TO_CLASSNAME.default,
        className
      )}
      {...props}
    />
  )
})


