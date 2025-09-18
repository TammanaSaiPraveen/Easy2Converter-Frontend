import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterSelect = SelectPrimitive.Root
export const ConverterSelectGroup = SelectPrimitive.Group
export const ConverterSelectValue = SelectPrimitive.Value

export const ConverterSelectTrigger = React.forwardRef(function ConverterSelectTrigger({ className, children, ...props }, ref) {
  return (
    <SelectPrimitive.Trigger ref={ref} className={cn('fc-select__trigger', className)} {...props}>
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="h-4 w-4 opacity-50" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
})

export const ConverterSelectScrollUpButton = React.forwardRef(function ConverterSelectScrollUpButton({ className, ...props }, ref) {
  return (
    <SelectPrimitive.ScrollUpButton ref={ref} className={cn('fc-select__scroll-btn', className)} {...props}>
      <ChevronUp className="h-4 w-4" />
    </SelectPrimitive.ScrollUpButton>
  )
})

export const ConverterSelectScrollDownButton = React.forwardRef(function ConverterSelectScrollDownButton({ className, ...props }, ref) {
  return (
    <SelectPrimitive.ScrollDownButton ref={ref} className={cn('fc-select__scroll-btn', className)} {...props}>
      <ChevronDown className="h-4 w-4" />
    </SelectPrimitive.ScrollDownButton>
  )
})

export const ConverterSelectContent = React.forwardRef(function ConverterSelectContent({ className, children, position = 'popper', ...props }, ref) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content ref={ref} className={cn('fc-select__content', position === 'popper' ? 'fc-select__content--popper' : '', className)} position={position} {...props}>
        <ConverterSelectScrollUpButton />
        <SelectPrimitive.Viewport className={cn('fc-select__viewport', position === 'popper' ? 'fc-select__viewport--popper' : '')}>
          {children}
        </SelectPrimitive.Viewport>
        <ConverterSelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
})

export const ConverterSelectLabel = React.forwardRef(function ConverterSelectLabel({ className, ...props }, ref) {
  return <SelectPrimitive.Label ref={ref} className={cn('fc-select__label', className)} {...props} />
})

export const ConverterSelectItem = React.forwardRef(function ConverterSelectItem({ className, children, ...props }, ref) {
  return (
    <SelectPrimitive.Item ref={ref} className={cn('fc-select__item', className)} {...props}>
      <span className="fc-select__indicator-wrap"><SelectPrimitive.ItemIndicator><Check className="h-4 w-4" /></SelectPrimitive.ItemIndicator></span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
})

export const ConverterSelectSeparator = React.forwardRef(function ConverterSelectSeparator({ className, ...props }, ref) {
  return <SelectPrimitive.Separator ref={ref} className={cn('fc-select__separator', className)} {...props} />
})


