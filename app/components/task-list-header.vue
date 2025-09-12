<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'

import type { TaskIntent } from './task.vue'
import CalendarStatusIndicator from '~/components/calendar-status-indicator.vue'
import Button from '~/components/ui/button/button.vue'
import Calendar from '~/components/ui/calendar/calendar.vue'
import Popover from '~/components/ui/popover.vue'
import Tooltip from '~/components/ui/tooltip.vue'
import { injectTasksRootContext } from './day-task-view.vue'

export type DateStatus =
    | 'pending'
    | 'completed'
    | 'pending-completed'
    | 'overdue'

interface Props {
    dateStatusMap: Map<string, DateStatus>
    hasOverdueTasks?: boolean
    intent?: TaskIntent
}

const date = defineModel<Temporal.PlainDate>('date', {
    required: true,
})

const props = withDefaults(defineProps<Props>(), {
    intent: 'solid',
})
const { isShrinked } = injectTasksRootContext()

const { language } = useNavigatorLanguage()
const formatedDate = computed(() => {
    return date.value.toLocaleString(language.value || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})

const isTransitioning = useState('isHeaderTransitioning', () => false)
let currentTimeout: undefined | NodeJS.Timeout

function toPreviousDate() {
    withPopoverProtection(() => {
        const previousDate = date.value.subtract({ days: 1 })
        date.value = previousDate
    })
}
function toNextDate() {
    withPopoverProtection(() => {
        const nextDate = date.value.add({ days: 1 })
        date.value = nextDate
    })
}
// function toToday() {
//     date.value = Temporal.Now.plainDateISO()
// }

const transitionDuration = 300
function withPopoverProtection(callback: () => void) {
    isTransitioning.value = true
    clearTimeout(currentTimeout)

    callback()

    currentTimeout = setTimeout(() => {
        isTransitioning.value = false
    }, transitionDuration)
}

const headerRef = useTemplateRef('header')
// const previousButtonRef = useTemplateRef('previousButtonRef')
const { width: headerWidth } = useElementSize(headerRef)
// const { width: previousButtonWidth } = useElementSize(previousButtonRef)
// const previousButtonWidthScaled = computed(() => {
//     return isShrinked ?
//             previousButtonWidth.value * 0.8
//         :   previousButtonWidth.value
// })
</script>

<template>
    <header
        ref="header"
        class="flex"
    >
        <Tooltip content="Previous day">
            <Button
                :intent="props.intent"
                icon="chevron-left"
                icon-size="1.8em"
                :is-grouped="true"
                aria-label="Previous day"
                @click="() => toPreviousDate()"
            />
        </Tooltip>
        <Popover
            :content-class="
                isShrinked ?
                    'scale-80 data-[side=bottom]:origin-top data-[side=left]:origin-right data-[side=right]:origin-left data-[side=top]:origin-bottom'
                :   ''
            "
            :content-style="{
                width: `${headerWidth}px`,
            }"
        >
            <template #trigger>
                <Button
                    :intent="props.intent"
                    icon="calendar"
                    :is-grouped="true"
                    class="relative w-full disabled:opacity-100"
                    inner-class="gap-3 text-lg"
                    icon-class="hidden mt-[1px] sm:block"
                    :disabled="isTransitioning"
                >
                    {{ formatedDate }}
                    <div
                        v-if="props.hasOverdueTasks"
                        class="size-2 rounded-full bg-destructive-shadow"
                    />
                </Button>
            </template>

            <Calendar
                v-model="date"
                calendar-label="Select date"
                :prevent-deselect="true"
                :intent="props.intent"
                :reverse-header="true"
            >
                <template #cell="{ plainDateStr }">
                    <CalendarStatusIndicator
                        :date-status-map="dateStatusMap"
                        :plain-date-str="plainDateStr"
                    />
                </template>
            </Calendar>
        </Popover>
        <Tooltip content="Next day">
            <Button
                :intent="props.intent"
                :is-grouped="true"
                icon="chevron-right"
                icon-size="1.8em"
                aria-label="Next day"
                @click="() => toNextDate()"
            />
        </Tooltip>
    </header>
</template>
