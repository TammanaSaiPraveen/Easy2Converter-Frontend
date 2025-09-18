import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { cn } from '../lib/cn'

export function ConverterCalendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('fc-calendar', className)}
      classNames={{
        months: 'fc-calendar__months',
        month: 'fc-calendar__month',
        caption: 'fc-calendar__caption',
        caption_label: 'fc-calendar__caption-label',
        nav: 'fc-calendar__nav',
        nav_button: 'fc-calendar__nav-btn fc-btn fc-btn--outline fc-btn--size-icon',
        nav_button_previous: 'fc-calendar__nav-prev',
        nav_button_next: 'fc-calendar__nav-next',
        table: 'fc-calendar__table',
        head_row: 'fc-calendar__head-row',
        head_cell: 'fc-calendar__head-cell',
        row: 'fc-calendar__row',
        cell: 'fc-calendar__cell',
        day: 'fc-calendar__day fc-btn fc-btn--ghost fc-btn--size-icon',
        day_range_end: 'fc-calendar__day-range-end',
        day_selected: 'fc-calendar__day--selected',
        day_today: 'fc-calendar__day--today',
        day_outside: 'fc-calendar__day--outside',
        day_disabled: 'fc-calendar__day--disabled',
        day_range_middle: 'fc-calendar__day--range-middle',
        day_hidden: 'fc-calendar__day--hidden',
        ...classNames,
      }}
      components={{
        IconLeft: (p) => <ChevronLeft className="h-4 w-4" {...p} />,
        IconRight: (p) => <ChevronRight className="h-4 w-4" {...p} />,
      }}
      {...props}
    />
  )
}


