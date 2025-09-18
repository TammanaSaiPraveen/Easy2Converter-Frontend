import * as React from 'react'
import { cn } from '../lib/cn'

export const ConverterTable = React.forwardRef(function ConverterTable({ className, ...props }, ref) {
  return (
    <div className="relative w-full overflow-auto">
      <table ref={ref} className={cn('fc-table', className)} {...props} />
    </div>
  )
})

export const ConverterTableHeader = React.forwardRef(function ConverterTableHeader({ className, ...props }, ref) {
  return <thead ref={ref} className={cn('fc-table__header', className)} {...props} />
})

export const ConverterTableBody = React.forwardRef(function ConverterTableBody({ className, ...props }, ref) {
  return <tbody ref={ref} className={cn('fc-table__body', className)} {...props} />
})

export const ConverterTableFooter = React.forwardRef(function ConverterTableFooter({ className, ...props }, ref) {
  return <tfoot ref={ref} className={cn('fc-table__footer', className)} {...props} />
})

export const ConverterTableRow = React.forwardRef(function ConverterTableRow({ className, ...props }, ref) {
  return <tr ref={ref} className={cn('fc-table__row', className)} {...props} />
})

export const ConverterTableHead = React.forwardRef(function ConverterTableHead({ className, ...props }, ref) {
  return <th ref={ref} className={cn('fc-table__head', className)} {...props} />
})

export const ConverterTableCell = React.forwardRef(function ConverterTableCell({ className, ...props }, ref) {
  return <td ref={ref} className={cn('fc-table__cell', className)} {...props} />
})

export const ConverterTableCaption = React.forwardRef(function ConverterTableCaption({ className, ...props }, ref) {
  return <caption ref={ref} className={cn('fc-table__caption', className)} {...props} />
})


