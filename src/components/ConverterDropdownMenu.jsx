import * as React from 'react'
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import { Check, ChevronRight, Circle } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterDropdownMenu = DropdownMenuPrimitive.Root
export const ConverterDropdownMenuTrigger = DropdownMenuPrimitive.Trigger
export const ConverterDropdownMenuGroup = DropdownMenuPrimitive.Group
export const ConverterDropdownMenuPortal = DropdownMenuPrimitive.Portal
export const ConverterDropdownMenuSub = DropdownMenuPrimitive.Sub
export const ConverterDropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

export const ConverterDropdownMenuSubTrigger = React.forwardRef(function ConverterDropdownMenuSubTrigger({ className, inset, children, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.SubTrigger ref={ref} className={cn('fc-dd__subtrigger', inset ? 'pl-8' : '', className)} {...props}>
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </DropdownMenuPrimitive.SubTrigger>
  )
})

export const ConverterDropdownMenuSubContent = React.forwardRef(function ConverterDropdownMenuSubContent({ className, ...props }, ref) {
  return <DropdownMenuPrimitive.SubContent ref={ref} className={cn('fc-dd__subcontent', className)} {...props} />
})

export const ConverterDropdownMenuContent = React.forwardRef(function ConverterDropdownMenuContent({ className, sideOffset = 4, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content ref={ref} sideOffset={sideOffset} className={cn('fc-dd__content', className)} {...props} />
    </DropdownMenuPrimitive.Portal>
  )
})

export const ConverterDropdownMenuItem = React.forwardRef(function ConverterDropdownMenuItem({ className, inset, ...props }, ref) {
  return <DropdownMenuPrimitive.Item ref={ref} className={cn('fc-dd__item', inset ? 'pl-8' : '', className)} {...props} />
})

export const ConverterDropdownMenuCheckboxItem = React.forwardRef(function ConverterDropdownMenuCheckboxItem({ className, children, checked, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.CheckboxItem ref={ref} className={cn('fc-dd__checkbox-item', className)} checked={checked} {...props}>
      <span className="fc-dd__indicator-wrap"><DropdownMenuPrimitive.ItemIndicator><Check className="h-4 w-4" /></DropdownMenuPrimitive.ItemIndicator></span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
})

export const ConverterDropdownMenuRadioItem = React.forwardRef(function ConverterDropdownMenuRadioItem({ className, children, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.RadioItem ref={ref} className={cn('fc-dd__radio-item', className)} {...props}>
      <span className="fc-dd__indicator-wrap"><DropdownMenuPrimitive.ItemIndicator><Circle className="h-2 w-2 fill-current" /></DropdownMenuPrimitive.ItemIndicator></span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
})

export const ConverterDropdownMenuLabel = React.forwardRef(function ConverterDropdownMenuLabel({ className, inset, ...props }, ref) {
  return <DropdownMenuPrimitive.Label ref={ref} className={cn('fc-dd__label', inset ? 'pl-8' : '', className)} {...props} />
})

export const ConverterDropdownMenuSeparator = React.forwardRef(function ConverterDropdownMenuSeparator({ className, ...props }, ref) {
  return <DropdownMenuPrimitive.Separator ref={ref} className={cn('fc-dd__separator', className)} {...props} />
})

export function ConverterDropdownMenuShortcut({ className, ...props }) {
  return <span className={cn('fc-dd__shortcut', className)} {...props} />
}


