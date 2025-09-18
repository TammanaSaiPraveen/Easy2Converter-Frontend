import * as React from 'react'
import * as MenubarPrimitive from '@radix-ui/react-menubar'
import { Check, ChevronRight, Circle } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterMenubarMenu = MenubarPrimitive.Menu
export const ConverterMenubarGroup = MenubarPrimitive.Group
export const ConverterMenubarPortal = MenubarPrimitive.Portal
export const ConverterMenubarSub = MenubarPrimitive.Sub
export const ConverterMenubarRadioGroup = MenubarPrimitive.RadioGroup

export const ConverterMenubar = React.forwardRef(function ConverterMenubar({ className, ...props }, ref) {
  return <MenubarPrimitive.Root ref={ref} className={cn('fc-menubar', className)} {...props} />
})

export const ConverterMenubarTrigger = React.forwardRef(function ConverterMenubarTrigger({ className, ...props }, ref) {
  return <MenubarPrimitive.Trigger ref={ref} className={cn('fc-menubar__trigger', className)} {...props} />
})

export const ConverterMenubarSubTrigger = React.forwardRef(function ConverterMenubarSubTrigger({ className, inset, children, ...props }, ref) {
  return (
    <MenubarPrimitive.SubTrigger ref={ref} className={cn('fc-menubar__subtrigger', inset ? 'pl-8' : '', className)} {...props}>
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </MenubarPrimitive.SubTrigger>
  )
})

export const ConverterMenubarSubContent = React.forwardRef(function ConverterMenubarSubContent({ className, ...props }, ref) {
  return <MenubarPrimitive.SubContent ref={ref} className={cn('fc-menubar__subcontent', className)} {...props} />
})

export const ConverterMenubarContent = React.forwardRef(function ConverterMenubarContent({ className, align = 'start', alignOffset = -4, sideOffset = 8, ...props }, ref) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content ref={ref} align={align} alignOffset={alignOffset} sideOffset={sideOffset} className={cn('fc-menubar__content', className)} {...props} />
    </MenubarPrimitive.Portal>
  )
})

export const ConverterMenubarItem = React.forwardRef(function ConverterMenubarItem({ className, inset, ...props }, ref) {
  return <MenubarPrimitive.Item ref={ref} className={cn('fc-menubar__item', inset ? 'pl-8' : '', className)} {...props} />
})

export const ConverterMenubarCheckboxItem = React.forwardRef(function ConverterMenubarCheckboxItem({ className, children, checked, ...props }, ref) {
  return (
    <MenubarPrimitive.CheckboxItem ref={ref} className={cn('fc-menubar__checkbox-item', className)} checked={checked} {...props}>
      <span className="fc-menubar__indicator-wrap"><MenubarPrimitive.ItemIndicator><Check className="h-4 w-4" /></MenubarPrimitive.ItemIndicator></span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
})

export const ConverterMenubarRadioItem = React.forwardRef(function ConverterMenubarRadioItem({ className, children, ...props }, ref) {
  return (
    <MenubarPrimitive.RadioItem ref={ref} className={cn('fc-menubar__radio-item', className)} {...props}>
      <span className="fc-menubar__indicator-wrap"><MenubarPrimitive.ItemIndicator><Circle className="h-2 w-2 fill-current" /></MenubarPrimitive.ItemIndicator></span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
})

export const ConverterMenubarLabel = React.forwardRef(function ConverterMenubarLabel({ className, inset, ...props }, ref) {
  return <MenubarPrimitive.Label ref={ref} className={cn('fc-menubar__label', inset ? 'pl-8' : '', className)} {...props} />
})

export const ConverterMenubarSeparator = React.forwardRef(function ConverterMenubarSeparator({ className, ...props }, ref) {
  return <MenubarPrimitive.Separator ref={ref} className={cn('fc-menubar__separator', className)} {...props} />
})

export function ConverterMenubarShortcut({ className, ...props }) {
  return <span className={cn('fc-menubar__shortcut', className)} {...props} />
}


