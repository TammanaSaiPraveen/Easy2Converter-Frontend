import * as React from 'react'
import { Drawer as DrawerPrimitive } from 'vaul'
import { cn } from '../lib/cn'

export function ConverterDrawer({ shouldScaleBackground = true, ...props }) {
  return <DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} {...props} />
}
export const ConverterDrawerTrigger = DrawerPrimitive.Trigger
export const ConverterDrawerPortal = DrawerPrimitive.Portal
export const ConverterDrawerClose = DrawerPrimitive.Close

export const ConverterDrawerOverlay = React.forwardRef(function ConverterDrawerOverlay({ className, ...props }, ref) {
  return <DrawerPrimitive.Overlay ref={ref} className={cn('fc-drawer__overlay', className)} {...props} />
})

export const ConverterDrawerContent = React.forwardRef(function ConverterDrawerContent({ className, children, ...props }, ref) {
  return (
    <ConverterDrawerPortal>
      <ConverterDrawerOverlay />
      <DrawerPrimitive.Content ref={ref} className={cn('fc-drawer__content', className)} {...props}>
        <div className="fc-drawer__handle" />
        {children}
      </DrawerPrimitive.Content>
    </ConverterDrawerPortal>
  )
})

export function ConverterDrawerHeader({ className, ...props }) {
  return <div className={cn('fc-drawer__header', className)} {...props} />
}

export function ConverterDrawerFooter({ className, ...props }) {
  return <div className={cn('fc-drawer__footer', className)} {...props} />
}

export const ConverterDrawerTitle = React.forwardRef(function ConverterDrawerTitle({ className, ...props }, ref) {
  return <DrawerPrimitive.Title ref={ref} className={cn('fc-drawer__title', className)} {...props} />
})

export const ConverterDrawerDescription = React.forwardRef(function ConverterDrawerDescription({ className, ...props }, ref) {
  return <DrawerPrimitive.Description ref={ref} className={cn('fc-drawer__description', className)} {...props} />
})


