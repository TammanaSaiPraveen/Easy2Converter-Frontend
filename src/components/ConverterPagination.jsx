import * as React from 'react'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import { cn } from '../lib/cn'

export function ConverterPagination({ className, ...props }) {
  return <nav role="navigation" aria-label="pagination" className={cn('fc-pagination', className)} {...props} />
}

export const ConverterPaginationContent = React.forwardRef(function ConverterPaginationContent({ className, ...props }, ref) {
  return <ul ref={ref} className={cn('fc-pagination__list', className)} {...props} />
})

export const ConverterPaginationItem = React.forwardRef(function ConverterPaginationItem({ className, ...props }, ref) {
  return <li ref={ref} className={cn('fc-pagination__item', className)} {...props} />
})

export function ConverterPaginationLink({ className, isActive, size = 'icon', ...props }) {
  return (
    <a aria-current={isActive ? 'page' : undefined} className={cn('fc-btn', 'fc-btn--ghost', size === 'default' ? 'fc-btn--size-default' : 'fc-btn--size-icon', isActive ? 'fc-btn--outline' : '', className)} {...props} />
  )
}

export function ConverterPaginationPrevious({ className, ...props }) {
  return (
    <ConverterPaginationLink aria-label="Go to previous page" size="default" className={cn('gap-1 pl-2.5', className)} {...props}>
      <ChevronLeft className="h-4 w-4" />
      <span>Previous</span>
    </ConverterPaginationLink>
  )
}

export function ConverterPaginationNext({ className, ...props }) {
  return (
    <ConverterPaginationLink aria-label="Go to next page" size="default" className={cn('gap-1 pr-2.5', className)} {...props}>
      <span>Next</span>
      <ChevronRight className="h-4 w-4" />
    </ConverterPaginationLink>
  )
}

export const ConverterPaginationEllipsis = React.forwardRef(function ConverterPaginationEllipsis({ className, ...props }, ref) {
  return (
    <span ref={ref} aria-hidden className={cn('fc-pagination__ellipsis', className)} {...props}>
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
})


