<script setup lang="ts">
import { UiText } from '#components'
// import { CalendarDate } from '@internationalized/date'

const calendarVariants = tv({
    slots: {
        root: [
            'flex w-full flex-col gap-5',
            'rounded-md border-2 bg-gray-50 p-2',
        ],
        header: 'flex items-center justify-between gap-3',
        headGridRow: 'grid grid-cols-7',
        bodyGridRow: [
            'flex',
            // 'first:*:*:border-t-2 last:*:*:border-b-2',
            'first:*:first:*:rounded-tl-sm last:*:last:*:rounded-br-sm first:*:last:*:rounded-tr-sm last:*:first:*:rounded-bl-sm',
        ],
        cell: ['w-full' /* 'first:*:border-l-2 last:*:border-r-2' */],
        item: [
            'inline-flex items-center justify-center',
            'whitespace-nowrap select-none',
            'focus-visible:outline-none disabled:pointer-events-none',

            'font-semibold',
            'ring-2 ring-inset',
            'relative shadow-brutal',
            // '*:not-first:-ml-0.5',

            'w-full',
            // sm
            'h-fixed-9 min-w-7 gap-1 text-sm',
        ],
    },
    defaultVariants: {
        intent: 'outline',
    },
    variants: {
        intent: {
            outline: {
                item: [
                    // LIGHT
                    'border-gray-800 bg-gray-50 text-gray-950 shadow-gray-800',
                    // // DARK
                    'dark:border-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:shadow-gray-300',
                    // ACTIVE
                    'active:translate-[3px] active:border-2 active:border-transparent active:ring-0',
                    // 'active:translate-[3px] active:shadow-none',
                    'data-[selected]:bg-gray-300',
                    'data-[outside-view]:border-gray-500 data-[outside-view]:bg-gray-100 data-[outside-view]:text-gray-500',
                ],
            },
        },
    },
})

const { root, header, headGridRow, bodyGridRow, cell, item } =
    calendarVariants()
</script>

<template>
    <CalendarRoot
        v-slot="{ weekDays, grid }"
        :class="root()"
        :fixed-weeks="true"
    >
        <CalendarHeader :class="header()">
            <CalendarPrev as-child>
                <UiButton
                    icon="chevron-left"
                    size="sm"
                    :is-squared="true"
                />
            </CalendarPrev>

            <CalendarHeading />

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
                    >
                        <CalendarCellTrigger
                            :day="weekDate"
                            :month="month.value"
                            :class="item()"
                        />
                    </CalendarCell>
                </CalendarGridRow>
            </CalendarGridBody>
        </CalendarGrid>
    </CalendarRoot>
</template>
