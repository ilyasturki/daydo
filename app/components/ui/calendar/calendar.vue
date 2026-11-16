<script setup lang="ts">
import type { CalendarRootProps } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import type { DateValue } from '@internationalized/date'
import { useForwardProps } from 'reka-ui'
import { Calendar } from 'reka-ui/namespaced'
import { Temporal } from 'temporal-polyfill'
import { reactivePick } from '@vueuse/core'

import type { CalendarVariantProps } from './calendar-variants'
import Button from '~/components/ui/button/button.vue'
import { toCalendarDate, toTemporal } from './calendar-utils'
import { calendarVariants } from './calendar-variants'

export interface CalendarProps {
    defaultValue?: Temporal.PlainDate
    calendarLabel?: string
    reverseHeader?: boolean

    intent?: CalendarVariantProps['intent']
    class?: ClassValue
}

const date = defineModel<Temporal.PlainDate>()
const props = defineProps<CalendarProps>()
defineSlots<{
    cell: (props: { plainDateStr: string }) => void
}>()

const rootProps = reactivePick(
    props,
    'calendarLabel',
) satisfies CalendarRootProps
const forwarded = useForwardProps(rootProps)

const calendarDate = computed(() => {
    if (date.value === undefined) {
        return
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
        return
    }
    return toCalendarDate(props.defaultValue)
})

const placeholder = ref<DateValue | undefined>()

function toCurrentMonth() {
    const today = Temporal.Now.plainDateISO()
    placeholder.value = toCalendarDate(today)
}

const { root, gridHead, bodyGridRow, itemOuter, itemInner } = calendarVariants({
    intent: props.intent,
})
</script>

<template>
    <Calendar.Root
        v-slot="{ weekDays, grid }"
        :class="
            root({
                class: [reverseHeader ? 'flex-col-reverse' : '', props.class],
            })
        "
        :model-value="calendarDate"
        :default-value="defaultValueCalDate"
        :placeholder="placeholder"
        weekday-format="short"
        :fixed-weeks="true"
        v-bind="forwarded"
        @update:model-value="parseCalendarDate"
        @update:placeholder="(value) => (placeholder = value)"
    >
        <Calendar.Header
            :class="cn('grid grid-cols-7', reverseHeader ? 'z-1' : '')"
        >
            <Calendar.Prev :as-child="true">
                <Button
                    icon="chevron-left"
                    :intent="props.intent"
                    size="sm"
                    :is-grouped="true"
                />
            </Calendar.Prev>

            <Button
                :intent="props.intent"
                size="sm"
                :is-grouped="true"
                class="col-span-5 grow"
                @click="toCurrentMonth"
            >
                <Calendar.Heading />
            </Button>

            <Calendar.Next :as-child="true">
                <Button
                    icon="chevron-right"
                    :intent="props.intent"
                    size="sm"
                    :is-grouped="true"
                />
            </Calendar.Next>
        </Calendar.Header>
        <Calendar.Grid
            v-for="month in grid"
            :key="month.value.toString()"
            class="flex flex-col gap-2"
        >
            <Calendar.GridHead :class="gridHead()">
                <p
                    v-if="props.calendarLabel"
                    class="self-center pt-0.5 text-lg font-semibold"
                >
                    {{ props.calendarLabel }}
                </p>
                <Calendar.GridRow class="grid h-8 grid-cols-7 items-center">
                    <Calendar.HeadCell
                        v-for="day in weekDays"
                        :key="day"
                        class="font-normal"
                    >
                        {{ day }}
                    </Calendar.HeadCell>
                </Calendar.GridRow>
            </Calendar.GridHead>
            <Calendar.GridBody>
                <Calendar.GridRow
                    v-for="(weekDates, index) in month.rows"
                    :key="`weekDate-${index}`"
                    :class="bodyGridRow()"
                >
                    <Calendar.Cell
                        v-for="weekDate in weekDates"
                        :key="weekDate.toString()"
                        :date="weekDate"
                        :as-child="true"
                    >
                        <Calendar.CellTrigger
                            v-slot="{ dayValue }"
                            as="td"
                            :day="weekDate"
                            :month="month.value"
                            :class="itemOuter()"
                        >
                            <span :class="itemInner()">
                                {{ dayValue }}
                                <slot
                                    name="cell"
                                    :plain-date-str="weekDate.toString()"
                                />
                            </span>
                        </Calendar.CellTrigger>
                    </Calendar.Cell>
                </Calendar.GridRow>
            </Calendar.GridBody>
        </Calendar.Grid>
    </Calendar.Root>
</template>
