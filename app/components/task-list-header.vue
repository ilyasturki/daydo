<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'
import { useElementSize, useNavigatorLanguage } from '@vueuse/core'

import type { TaskIntent } from './task.vue'
import CalendarStatusIndicator from '~/components/calendar-status-indicator.vue'
import SlideTransition from '~/components/slide-transition.vue'
import Button from '~/components/ui/button/button.vue'
import Calendar from '~/components/ui/calendar/calendar.vue'
import Icon from '~/components/ui/icon.vue'
import Popover from '~/components/ui/popover.vue'
import Tooltip from '~/components/ui/tooltip.vue'
import { SlideDirection } from '~/types/slide-direction'
import { injectTasksRootContext } from './day-task.vue'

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

const slideDirection = ref<SlideDirection>(SlideDirection.right)

function toPreviousDate() {
    slideDirection.value = SlideDirection.right
    const previousDate = date.value.subtract({ days: 1 })
    date.value = previousDate
}
function toNextDate() {
    slideDirection.value = SlideDirection.left
    const nextDate = date.value.add({ days: 1 })
    date.value = nextDate
}

const headerRef = useTemplateRef('header')
const { width: headerWidth } = useElementSize(headerRef)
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
                @click="toPreviousDate"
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
                    :is-grouped="true"
                    class="w-full disabled:opacity-100"
                    inner-class="relative min-w-0 flex-1 overflow-hidden text-lg"
                    icon-class="hidden mt-[1px] sm:block"
                >
                    <SlideTransition :direction="slideDirection">
                        <span
                            :key="formatedDate"
                            class="absolute inset-0 flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            <Icon name="calendar" />
                            {{ formatedDate }}
                            <span
                                v-if="props.hasOverdueTasks"
                                class="size-2 rounded-full bg-destructive-shadow"
                            />
                        </span>
                    </SlideTransition>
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
                @click="toNextDate"
            />
        </Tooltip>
    </header>
</template>
