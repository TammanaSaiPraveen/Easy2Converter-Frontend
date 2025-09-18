import * as React from 'react'
import { ChevronRight, MoreHorizontal } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterBreadcrumb = React.forwardRef(function ConverterBreadcrumb(
  { separator, ...props },
  ref
) {
  return <nav ref={ref} aria-label="breadcrumb" {...props} />
})

export const ConverterBreadcrumbList = React.forwardRef(function ConverterBreadcrumbList(
  { className, ...props },
  ref
) {
  return <ol ref={ref} className={cn('fc-breadcrumb__list', className)} {...props} />
})

export const ConverterBreadcrumbItem = React.forwardRef(function ConverterBreadcrumbItem(
  { className, ...props },
  ref
) {
  return <li ref={ref} className={cn('fc-breadcrumb__item', className)} {...props} />
})

export const ConverterBreadcrumbLink = React.forwardRef(function ConverterBreadcrumbLink(
  { asChild, className, ...props },
  ref
) {
  const Comp = asChild ? 'span' : 'a'
  return <Comp ref={ref} className={cn('fc-breadcrumb__link', className)} {...props} />
})

export const ConverterBreadcrumbPage = React.forwardRef(function ConverterBreadcrumbPage(
  { className, ...props },
  ref
) {
  return <span ref={ref} role="link" aria-disabled="true" aria-current="page" className={cn('fc-breadcrumb__page', className)} {...props} />
})

export function ConverterBreadcrumbSeparator({ children, className, ...props }) {
  return (
    <li role="presentation" aria-hidden="true" className={cn('fc-breadcrumb__separator', className)} {...props}>
      {children ?? <ChevronRight className="fc-breadcrumb__chevron" />}
    </li>
  )
}

export function ConverterBreadcrumbEllipsis({ className, ...props }) {
  return (
    <span role="presentation" aria-hidden="true" className={cn('fc-breadcrumb__ellipsis', className)} {...props}>
      <MoreHorizontal className="fc-breadcrumb__more" />
      <span className="sr-only">More</span>
    </span>
  )
}


