<script setup lang="ts">
import {
    useForwardPropsEmits,
    type CalendarRootEmits,
    type CalendarRootProps,
} from 'reka-ui'
import { calendarVariants } from './calendar-variants'

export type CalendarProps = CalendarRootProps & {}

const props = withDefaults(defineProps<CalendarProps>(), { fixedWeeks: true })
const emit = defineEmits<CalendarRootEmits>()

const rootProps = reactiveOmit(props) satisfies CalendarRootProps

const forwarded = useForwardPropsEmits(rootProps, emit)

const { root, header, headGridRow, bodyGridRow, cell, itemOuter, itemInner } =
    calendarVariants()
</script>

<template>
    <CalendarRoot
        v-slot="{ weekDays, grid }"
        :class="root()"
        v-bind="forwarded"
    >
        <CalendarHeader :class="header()">
            <CalendarPrev as-child>
                <UiButton
                    icon="chevron-left"
                    size="sm"
                    :is-squared="true"
                />
            </CalendarPrev>

            <UiText :as-child="true">
                <CalendarHeading />
            </UiText>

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
                    :class="bodyGridRow({ class: 'group' })"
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
