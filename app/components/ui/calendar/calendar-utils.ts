import type { DateValue } from '@internationalized/date'
import { Temporal } from 'temporal-polyfill'
import { CalendarDate } from '@internationalized/date'

export function toCalendarDate(temporalDate: Temporal.PlainDate): DateValue {
    return new CalendarDate(
        temporalDate.year,
        temporalDate.month,
        temporalDate.day,
    )
}

export function toTemporal(calDate: DateValue): Temporal.PlainDate {
    return Temporal.PlainDate.from({
        year: calDate.year,
        month: calDate.month,
        day: calDate.day,
    })
}
