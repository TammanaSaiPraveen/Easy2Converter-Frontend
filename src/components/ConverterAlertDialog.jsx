import * as React from 'react'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import { cn } from '../lib/cn'
import { ConverterButton } from './ConverterButton'

export const ConverterAlertDialog = AlertDialogPrimitive.Root
export const ConverterAlertDialogTrigger = AlertDialogPrimitive.Trigger
export const ConverterAlertDialogPortal = AlertDialogPrimitive.Portal

export const ConverterAlertDialogOverlay = React.forwardRef(function ConverterAlertDialogOverlay(
  { className, ...props },
  ref
) {
  return (
    <AlertDialogPrimitive.Overlay
      ref={ref}
      className={cn('fc-alert__overlay', className)}
      {...props}
    />
  )
})

export const ConverterAlertDialogContent = React.forwardRef(function ConverterAlertDialogContent(
  { className, children, ...props },
  ref
) {
  return (
    <ConverterAlertDialogPortal>
      <ConverterAlertDialogOverlay />
      <AlertDialogPrimitive.Content
        ref={ref}
        className={cn('fc-alert__content', className)}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Content>
    </ConverterAlertDialogPortal>
  )
})

export function ConverterAlertDialogHeader({ className, ...props }) {
  return <div className={cn('fc-alert__header', className)} {...props} />
}

export function ConverterAlertDialogFooter({ className, ...props }) {
  return <div className={cn('fc-alert__footer', className)} {...props} />
}

export const ConverterAlertDialogTitle = React.forwardRef(function ConverterAlertDialogTitle(
  { className, ...props },
  ref
) {
  return (
    <AlertDialogPrimitive.Title
      ref={ref}
      className={cn('fc-alert__title', className)}
      {...props}
    />
  )
})

export const ConverterAlertDialogDescription = React.forwardRef(function ConverterAlertDialogDescription(
  { className, ...props },
  ref
) {
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      className={cn('fc-alert__description', className)}
      {...props}
    />
  )
})

export const ConverterAlertDialogAction = React.forwardRef(function ConverterAlertDialogAction(
  { className, children, ...props },
  ref
) {
  return (
    <AlertDialogPrimitive.Action asChild>
      <ConverterButton ref={ref} className={className} {...props}>
        {children}
      </ConverterButton>
    </AlertDialogPrimitive.Action>
  )
})

export const ConverterAlertDialogCancel = React.forwardRef(function ConverterAlertDialogCancel(
  { className, children, ...props },
  ref
) {
  return (
    <AlertDialogPrimitive.Cancel asChild>
      <ConverterButton ref={ref} variant="outline" className={cn('mt-2 sm:mt-0', className)} {...props}>
        {children}
      </ConverterButton>
    </AlertDialogPrimitive.Cancel>
  )
})


