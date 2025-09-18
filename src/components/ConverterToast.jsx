import * as React from 'react'
import * as ToastPrimitives from '@radix-ui/react-toast'
import { cn } from '../lib/cn'

export const ConverterToastProvider = ToastPrimitives.Provider

export const ConverterToastViewport = React.forwardRef(function ConverterToastViewport({ className, ...props }, ref) {
  return <ToastPrimitives.Viewport ref={ref} className={cn('fc-toast__viewport', className)} {...props} />
})

export const ConverterToastRoot = React.forwardRef(function ConverterToastRoot({ className, ...props }, ref) {
  return <ToastPrimitives.Root ref={ref} className={cn('fc-toast__root', className)} {...props} />
})

export const ConverterToastAction = React.forwardRef(function ConverterToastAction({ className, ...props }, ref) {
  return <ToastPrimitives.Action ref={ref} className={cn('fc-btn fc-btn--outline fc-btn--size-default', className)} {...props} />
})

export const ConverterToastClose = React.forwardRef(function ConverterToastClose({ className, ...props }, ref) {
  return <ToastPrimitives.Close ref={ref} className={cn('fc-toast__close', className)} {...props} />
})

export const ConverterToastTitle = React.forwardRef(function ConverterToastTitle({ className, ...props }, ref) {
  return <ToastPrimitives.Title ref={ref} className={cn('fc-toast__title', className)} {...props} />
})

export const ConverterToastDescription = React.forwardRef(function ConverterToastDescription({ className, ...props }, ref) {
  return <ToastPrimitives.Description ref={ref} className={cn('fc-toast__description', className)} {...props} />
})


