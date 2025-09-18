import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterDialog = DialogPrimitive.Root
export const ConverterDialogTrigger = DialogPrimitive.Trigger
export const ConverterDialogPortal = DialogPrimitive.Portal
export const ConverterDialogClose = DialogPrimitive.Close

export const ConverterDialogOverlay = React.forwardRef(function ConverterDialogOverlay({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Overlay ref={ref} className={cn('fc-dialog__overlay', className)} {...props} />
  )
})

export const ConverterDialogContent = React.forwardRef(function ConverterDialogContent({ className, children, ...props }, ref) {
  return (
    <ConverterDialogPortal>
      <ConverterDialogOverlay />
      <DialogPrimitive.Content ref={ref} className={cn('fc-dialog__content', className)} {...props}>
        {children}
        <DialogPrimitive.Close className="fc-dialog__close">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </ConverterDialogPortal>
  )
})

export function ConverterDialogHeader({ className, ...props }) {
  return <div className={cn('fc-dialog__header', className)} {...props} />
}

export function ConverterDialogFooter({ className, ...props }) {
  return <div className={cn('fc-dialog__footer', className)} {...props} />
}

export const ConverterDialogTitle = React.forwardRef(function ConverterDialogTitle({ className, ...props }, ref) {
  return <DialogPrimitive.Title ref={ref} className={cn('fc-dialog__title', className)} {...props} />
})

export const ConverterDialogDescription = React.forwardRef(function ConverterDialogDescription({ className, ...props }, ref) {
  return <DialogPrimitive.Description ref={ref} className={cn('fc-dialog__description', className)} {...props} />
})


