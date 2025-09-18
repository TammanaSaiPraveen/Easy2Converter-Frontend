import * as React from 'react'
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { cn } from '../lib/cn'
import { ConverterButton } from './ConverterButton'

const ToggleGroupContext = React.createContext({ size: 'default', variant: 'default' })

export const ConverterToggleGroup = React.forwardRef(function ConverterToggleGroup({ className, variant, size, children, ...props }, ref) {
  return (
    <ToggleGroupPrimitive.Root ref={ref} className={cn('fc-togglegroup', className)} {...props}>
      <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
})

export const ConverterToggleGroupItem = React.forwardRef(function ConverterToggleGroupItem({ className, children, variant, size, ...props }, ref) {
  const context = React.useContext(ToggleGroupContext)
  return (
    <ToggleGroupPrimitive.Item ref={ref} className={cn('fc-toggle', className)} {...props}>
      <ConverterButton variant={(context.variant || variant) === 'outline' ? 'outline' : 'ghost'} size={context.size || size} asChild>
        <span>{children}</span>
      </ConverterButton>
    </ToggleGroupPrimitive.Item>
  )
})


