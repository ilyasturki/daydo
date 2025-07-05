<script setup lang="ts">
import type { CalendarRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { DateValue } from '@internationalized/date'
import { useForwardProps } from 'reka-ui'
import { Temporal } from 'temporal-polyfill'

import type { CalendarVariantProps } from './calendar-variants'
import { toCalendarDate, toTemporal } from './calendar-utils'
import { calendarVariants } from './calendar-variants'

export type CalendarProps = {
    defaultValue?: Temporal.PlainDate
    calendarLabel?: string
    fixedWeeks?: boolean
    preventDeselect?: boolean
    reverseHeader?: boolean

    intent?: CalendarVariantProps['intent']
    class?: HTMLAttributes['class']
}

const date = defineModel<Temporal.PlainDate>()
const props = withDefaults(defineProps<CalendarProps>(), {
    fixedWeeks: true,
    reverseHeader: false,
})

const rootProps = reactivePick(
    props,
    'calendarLabel',
    'fixedWeeks',
    'preventDeselect',
) satisfies CalendarRootProps
const forwarded = useForwardProps(rootProps)

const calendarDate = computed(() => {
    if (date.value === undefined) {
        return undefined
    }
    return toCalendarDate(date.value)
})
function parseCalendarDate(calDate: DateValue | undefined) {
    if (calDate === undefined) {
        date.value = undefined
        return
    }

    date.value = toTemporal(calDate)
}

const defaultValueCalDate = computed(() => {
    if (props.defaultValue === undefined) {
        return undefined
    }
    return toCalendarDate(props.defaultValue)
})

const placeholder = ref<DateValue | undefined>()

function toCurrentMonth() {
    const today = Temporal.Now.plainDateISO()
    placeholder.value = toCalendarDate(today)
}

const { root, bodyGridRow, itemOuter, itemInner } = calendarVariants({
    intent: props.intent,
})
</script>

<template>
    <CalendarRoot
        v-slot="{ weekDays, grid }"
        :class="
            root({
                class: cn(reverseHeader ? 'flex-col-reverse' : '', props.class),
            })
        "
        :model-value="calendarDate"
        :default-value="defaultValueCalDate"
        :placeholder="placeholder"
        weekday-format="short"
        v-bind="forwarded"
        @update:model-value="parseCalendarDate"
        @update:placeholder="(value) => (placeholder = value)"
    >
        <CalendarHeader
            :class="cn('grid grid-cols-7', reverseHeader ? 'z-1' : '')"
        >
            <CalendarPrev as-child>
                <UiButton
                    icon="chevron-left"
                    :intent="props.intent"
                    size="sm"
                    :is-grouped="true"
                />
            </CalendarPrev>

            <UiButton
                :intent="props.intent"
                size="sm"
                :is-grouped="true"
                outer-class="grow col-span-5"
                @click="toCurrentMonth"
            >
                <CalendarHeading />
            </UiButton>

            <CalendarNext as-child>
                <UiButton
                    icon="chevron-right"
                    :intent="props.intent"
                    size="sm"
                    :is-grouped="true"
                />
            </CalendarNext>
        </CalendarHeader>
        <CalendarGrid
            v-for="month in grid"
            :key="month.value.toString()"
            class="flex flex-col gap-2"
        >
            <CalendarGridHead
                class="flex flex-col gap-0.5 rounded-sm border-2 bg-white shadow-brutal shadow-gray-800 dark:bg-gray-700 dark:shadow-gray-50"
            >
                <p
                    v-if="props.calendarLabel"
                    class="self-center pt-0.5 text-lg font-semibold"
                >
                    {{ props.calendarLabel }}
                </p>
                <CalendarGridRow class="grid h-8 grid-cols-7 items-center">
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
