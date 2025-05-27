<script setup lang="ts">
import { useForwardProps, type CalendarRootProps } from 'reka-ui'
import { calendarVariants } from './calendar-variants'
import { CalendarDate } from '@internationalized/date'
import { Temporal } from 'temporal-polyfill'

export type CalendarProps = {
    calendarLabel?: string
    fixedWeeks?: boolean
    preventDeselect?: boolean
}

const date = defineModel<Temporal.PlainDate>()
const props = withDefaults(defineProps<CalendarProps>(), { fixedWeeks: true })

defineSlots<{
    'header-right': void
    'header-left': void
}>()

const rootProps = reactivePick(
    props,
    'calendarLabel',
    'fixedWeeks',
    'preventDeselect',
) satisfies CalendarRootProps
const forwarded = useForwardProps(rootProps)

const { root, header, headGridRow, bodyGridRow, cell, itemOuter, itemInner } =
    calendarVariants()

const calendarDate = computed(() => {
    if (date.value === undefined) {
        return undefined
    }
    return new CalendarDate(date.value.year, date.value.month, date.value.day)
})
function parseCalendarDate(calDate: CalendarDate | undefined) {
    if (calDate === undefined) {
        date.value = undefined
        return
    }

    date.value = Temporal.PlainDate.from({
        year: calDate.year,
        month: calDate.month,
        day: calDate.day,
    })
}
</script>

<template>
    <CalendarRoot
        v-slot="{ weekDays, grid }"
        :class="root()"
        :model-value="calendarDate"
        v-bind="forwarded"
        @update:model-value="parseCalendarDate"
    >
        <CalendarHeader :class="header()">
            <CalendarPrev as-child>
                <UiButton
                    icon="chevron-left"
                    size="sm"
                    :is-squared="true"
                />
            </CalendarPrev>

            <slot name="header-left" />

            <UiText :as-child="true">
                <CalendarHeading />
            </UiText>

            <slot name="header-right" />

            <CalendarNext as-child>
                <UiButton
                    icon="chevron-right"
                    size="sm"
                    :is-squared="true"
                />
            </CalendarNext>
        </CalendarHeader>
        <CalendarGrid
            v-for="month in grid"
            :key="month.value.toString()"
        >
            <CalendarGridHead>
                <CalendarGridRow :class="headGridRow()">
                    <CalendarHeadCell
                        v-for="day in weekDays"
                        :key="day"
                    >
                        <UiText>
                            {{ day }}
                        </UiText>
                    </CalendarHeadCell>
                </CalendarGridRow>
            </CalendarGridHead>
            <CalendarGridBody>
                <CalendarGridRow
                    v-for="(weekDates, index) in month.rows"
                    :key="`weekDate-${index}`"
                    :class="bodyGridRow()"
                >
                    <CalendarCell
                        v-for="weekDate in weekDates"
                        :key="weekDate.toString()"
                        :date="weekDate"
                        :class="cell()"
                        as-child
                    >
                        <CalendarCellTrigger
                            v-slot="{ dayValue }"
                            as="td"
                            :day="weekDate"
                            :month="month.value"
                            :class="itemOuter()"
                        >
                            <span :class="itemInner()">{{ dayValue }}</span>
                        </CalendarCellTrigger>
                    </CalendarCell>
                </CalendarGridRow>
            </CalendarGridBody>
        </CalendarGrid>
    </CalendarRoot>
</template>
