import * as React from 'react'
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu'
import { Check, ChevronRight, Circle } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterContextMenu = ContextMenuPrimitive.Root
export const ConverterContextMenuTrigger = ContextMenuPrimitive.Trigger
export const ConverterContextMenuGroup = ContextMenuPrimitive.Group
export const ConverterContextMenuPortal = ContextMenuPrimitive.Portal
export const ConverterContextMenuSub = ContextMenuPrimitive.Sub
export const ConverterContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup

export const ConverterContextMenuSubTrigger = React.forwardRef(function ConverterContextMenuSubTrigger({ className, inset, children, ...props }, ref) {
  return (
    <ContextMenuPrimitive.SubTrigger ref={ref} className={cn('fc-cm__subtrigger', inset ? 'pl-8' : '', className)} {...props}>
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </ContextMenuPrimitive.SubTrigger>
  )
})

export const ConverterContextMenuSubContent = React.forwardRef(function ConverterContextMenuSubContent({ className, ...props }, ref) {
  return <ContextMenuPrimitive.SubContent ref={ref} className={cn('fc-cm__subcontent', className)} {...props} />
})

export const ConverterContextMenuContent = React.forwardRef(function ConverterContextMenuContent({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content ref={ref} className={cn('fc-cm__content', className)} {...props} />
    </ContextMenuPrimitive.Portal>
  )
})

export const ConverterContextMenuItem = React.forwardRef(function ConverterContextMenuItem({ className, inset, ...props }, ref) {
  return <ContextMenuPrimitive.Item ref={ref} className={cn('fc-cm__item', inset ? 'pl-8' : '', className)} {...props} />
})

export const ConverterContextMenuCheckboxItem = React.forwardRef(function ConverterContextMenuCheckboxItem({ className, children, checked, ...props }, ref) {
  return (
    <ContextMenuPrimitive.CheckboxItem ref={ref} className={cn('fc-cm__checkbox-item', className)} checked={checked} {...props}>
      <span className="fc-cm__indicator-wrap"><ContextMenuPrimitive.ItemIndicator><Check className="h-4 w-4" /></ContextMenuPrimitive.ItemIndicator></span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
})

export const ConverterContextMenuRadioItem = React.forwardRef(function ConverterContextMenuRadioItem({ className, children, ...props }, ref) {
  return (
    <ContextMenuPrimitive.RadioItem ref={ref} className={cn('fc-cm__radio-item', className)} {...props}>
      <span className="fc-cm__indicator-wrap"><ContextMenuPrimitive.ItemIndicator><Circle className="h-2 w-2 fill-current" /></ContextMenuPrimitive.ItemIndicator></span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
})

export const ConverterContextMenuLabel = React.forwardRef(function ConverterContextMenuLabel({ className, inset, ...props }, ref) {
  return <ContextMenuPrimitive.Label ref={ref} className={cn('fc-cm__label', inset ? 'pl-8' : '', className)} {...props} />
})

export const ConverterContextMenuSeparator = React.forwardRef(function ConverterContextMenuSeparator({ className, ...props }, ref) {
  return <ContextMenuPrimitive.Separator ref={ref} className={cn('fc-cm__separator', className)} {...props} />
})

export function ConverterContextMenuShortcut({ className, ...props }) {
  return <span className={cn('fc-cm__shortcut', className)} {...props} />
}


