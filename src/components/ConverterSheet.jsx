import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterSheet = DialogPrimitive.Root
export const ConverterSheetTrigger = DialogPrimitive.Trigger
export const ConverterSheetClose = DialogPrimitive.Close
export const ConverterSheetPortal = DialogPrimitive.Portal

export const ConverterSheetOverlay = React.forwardRef(function ConverterSheetOverlay({ className, ...props }, ref) {
  return <DialogPrimitive.Overlay ref={ref} className={cn('fc-sheet__overlay', className)} {...props} />
})

export const ConverterSheetContent = React.forwardRef(function ConverterSheetContent({ side = 'right', className, children, ...props }, ref) {
  return (
    <ConverterSheetPortal>
      <ConverterSheetOverlay />
      <DialogPrimitive.Content ref={ref} className={cn('fc-sheet__content', `fc-sheet__content--${side}`, className)} {...props}>
        {children}
        <DialogPrimitive.Close className="fc-dialog__close"><X className="h-4 w-4" /><span className="sr-only">Close</span></DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </ConverterSheetPortal>
  )
})

export const ConverterSheetHeader = React.forwardRef(function ConverterSheetHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-dialog__header', className)} {...props} />
})
export const ConverterSheetFooter = React.forwardRef(function ConverterSheetFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-dialog__footer', className)} {...props} />
})
export const ConverterSheetTitle = React.forwardRef(function ConverterSheetTitle({ className, ...props }, ref) {
  return <DialogPrimitive.Title ref={ref} className={cn('fc-dialog__title', className)} {...props} />
})
export const ConverterSheetDescription = React.forwardRef(function ConverterSheetDescription({ className, ...props }, ref) {
  return <DialogPrimitive.Description ref={ref} className={cn('fc-dialog__description', className)} {...props} />
})


