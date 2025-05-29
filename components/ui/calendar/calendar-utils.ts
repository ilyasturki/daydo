import { CalendarDate } from '@internationalized/date'
import { Temporal } from 'temporal-polyfill'

export function toCalendarDate(temporalDate: Temporal.PlainDate): CalendarDate {
    return new CalendarDate(
        temporalDate.year,
        temporalDate.month,
        temporalDate.day,
    )
}

export function toTemporal(calDate: CalendarDate): Temporal.PlainDate {
    return Temporal.PlainDate.from({
        year: calDate.year,
        month: calDate.month,
        day: calDate.day,
    })
}
