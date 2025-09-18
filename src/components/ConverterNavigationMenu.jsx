import * as React from 'react'
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import { ChevronDown } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterNavigationMenu = React.forwardRef(function ConverterNavigationMenu({ className, children, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Root ref={ref} className={cn('fc-nav', className)} {...props}>
      {children}
      <ConverterNavigationMenuViewport />
    </NavigationMenuPrimitive.Root>
  )
})

export const ConverterNavigationMenuList = React.forwardRef(function ConverterNavigationMenuList({ className, ...props }, ref) {
  return <NavigationMenuPrimitive.List ref={ref} className={cn('fc-nav__list', className)} {...props} />
})

export const ConverterNavigationMenuItem = NavigationMenuPrimitive.Item

export const ConverterNavigationMenuTrigger = React.forwardRef(function ConverterNavigationMenuTrigger({ className, children, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Trigger ref={ref} className={cn('fc-nav__trigger', className)} {...props}>
      {children}
      <ChevronDown className="fc-nav__chevron" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  )
})

export const ConverterNavigationMenuContent = React.forwardRef(function ConverterNavigationMenuContent({ className, ...props }, ref) {
  return <NavigationMenuPrimitive.Content ref={ref} className={cn('fc-nav__content', className)} {...props} />
})

export const ConverterNavigationMenuLink = NavigationMenuPrimitive.Link

export const ConverterNavigationMenuViewport = React.forwardRef(function ConverterNavigationMenuViewport({ className, ...props }, ref) {
  return (
    <div className="fc-nav__viewport-wrap">
      <NavigationMenuPrimitive.Viewport ref={ref} className={cn('fc-nav__viewport', className)} {...props} />
    </div>
  )
})

export const ConverterNavigationMenuIndicator = React.forwardRef(function ConverterNavigationMenuIndicator({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Indicator ref={ref} className={cn('fc-nav__indicator', className)} {...props}>
      <div className="fc-nav__indicator-tip" />
    </NavigationMenuPrimitive.Indicator>
  )
})


