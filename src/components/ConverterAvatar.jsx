import * as React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { cn } from '../lib/cn'

export const ConverterAvatar = React.forwardRef(function ConverterAvatar(
  { className, ...props },
  ref
) {
  return (
    <AvatarPrimitive.Root
      ref={ref}
      className={cn('fc-avatar', className)}
      {...props}
    />
  )
})

export const ConverterAvatarImage = React.forwardRef(function ConverterAvatarImage(
  { className, ...props },
  ref
) {
  return (
    <AvatarPrimitive.Image
      ref={ref}
      className={cn('fc-avatar__image', className)}
      {...props}
    />
  )
})

export const ConverterAvatarFallback = React.forwardRef(function ConverterAvatarFallback(
  { className, ...props },
  ref
) {
  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      className={cn('fc-avatar__fallback', className)}
      {...props}
    />
  )
})


