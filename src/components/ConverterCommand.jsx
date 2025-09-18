import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { Command as CommandPrimitive } from 'cmdk'
import { Search } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterCommand = React.forwardRef(function ConverterCommand({ className, ...props }, ref) {
  return (
    <CommandPrimitive ref={ref} className={cn('fc-cmd', className)} {...props} />
  )
})

export function ConverterCommandDialog({ children, ...props }) {
  return (
    <DialogPrimitive.Root {...props}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fc-dialog__overlay" />
        <DialogPrimitive.Content className="fc-dialog__content">
          <ConverterCommand className="fc-cmd--in-dialog">{children}</ConverterCommand>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export const ConverterCommandInput = React.forwardRef(function ConverterCommandInput({ className, ...props }, ref) {
  return (
    <div className="fc-cmd__input-wrap">
      <Search className="fc-cmd__search-icon" />
      <CommandPrimitive.Input ref={ref} className={cn('fc-cmd__input', className)} {...props} />
    </div>
  )
})

export const ConverterCommandList = React.forwardRef(function ConverterCommandList({ className, ...props }, ref) {
  return <CommandPrimitive.List ref={ref} className={cn('fc-cmd__list', className)} {...props} />
})

export const ConverterCommandEmpty = React.forwardRef(function ConverterCommandEmpty(props, ref) {
  return <CommandPrimitive.Empty ref={ref} className="fc-cmd__empty" {...props} />
})

export const ConverterCommandGroup = React.forwardRef(function ConverterCommandGroup({ className, ...props }, ref) {
  return <CommandPrimitive.Group ref={ref} className={cn('fc-cmd__group', className)} {...props} />
})

export const ConverterCommandSeparator = React.forwardRef(function ConverterCommandSeparator({ className, ...props }, ref) {
  return <CommandPrimitive.Separator ref={ref} className={cn('fc-cmd__separator', className)} {...props} />
})

export const ConverterCommandItem = React.forwardRef(function ConverterCommandItem({ className, ...props }, ref) {
  return <CommandPrimitive.Item ref={ref} className={cn('fc-cmd__item', className)} {...props} />
})

export function ConverterCommandShortcut({ className, ...props }) {
  return <span className={cn('fc-cmd__shortcut', className)} {...props} />
}


