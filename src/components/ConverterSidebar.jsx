import * as React from 'react'
import { cn } from '../lib/cn'

export function ConverterSidebarProvider({ defaultOpen = true, className, children, ...props }) {
  const [open, setOpen] = React.useState(defaultOpen)
  const context = React.useMemo(() => ({ open, setOpen, toggle: () => setOpen((v) => !v) }), [open])
  return (
    <SidebarContext.Provider value={context}>
      <div className={cn('fc-sidebar__wrapper', className)} {...props}>{children}</div>
    </SidebarContext.Provider>
  )
}

const SidebarContext = React.createContext({ open: true, setOpen: () => {}, toggle: () => {} })
export function useConverterSidebar() { return React.useContext(SidebarContext) }

export const ConverterSidebar = React.forwardRef(function ConverterSidebar({ className, side = 'left', children, ...props }, ref) {
  const { open } = useConverterSidebar()
  return (
    <div ref={ref} data-open={open} className={cn('fc-sidebar', side === 'right' ? 'fc-sidebar--right' : 'fc-sidebar--left', className)} {...props}>
      <div className="fc-sidebar__inner">{children}</div>
    </div>
  )
})

export const ConverterSidebarInset = React.forwardRef(function ConverterSidebarInset({ className, ...props }, ref) {
  return <main ref={ref} className={cn('fc-sidebar__inset', className)} {...props} />
})

export function ConverterSidebarTrigger({ className, ...props }) {
  const { toggle } = useConverterSidebar()
  return <button className={cn('fc-btn', 'fc-btn--ghost', 'fc-btn--size-icon', className)} onClick={toggle} {...props} />
}


