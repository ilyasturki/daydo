<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'
import type { TaskIntent } from './task.vue'

const date = defineModel<Temporal.PlainDate>('date', {
    required: true,
})

const props = withDefaults(
    defineProps<{
        intent?: TaskIntent
    }>(),
    {
        intent: 'solid',
    },
)

const { language } = useNavigatorLanguage()
const formatedDate = computed(() => {
    return date.value.toLocaleString(language.value || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})

function toPreviousDate() {
    const previousDate = date.value.subtract({ days: 1 })
    date.value = previousDate
}
function toNextDate() {
    const nextDate = date.value.add({ days: 1 })
    date.value = nextDate
}
function toToday() {
    date.value = Temporal.Now.plainDateISO()
}
</script>

<template>
    <header class="flex">
        <UiTooltip content="Previous day">
            <UiButton
                :intent="props.intent"
                icon="chevron-left"
                icon-size="1.8em"
                :is-grouped="true"
                @click="toPreviousDate"
            />
        </UiTooltip>
        <UiPopover
            :trigger="{
                intent: props.intent,
                icon: 'calendar',
                isGrouped: true,
                outerClass: 'w-full',
                innerClass: 'gap-3 text-lg',
                iconClass: 'hidden mt-[1px] sm:block',
            }"
            :trigger-label="formatedDate"
            content-class="w-[var(--reka-popover-trigger-width)]"
        >
            <UiCalendar
                v-model="date"
                calendar-label="Select date"
                :prevent-deselect="true"
            >
                <template #header-right>
                    <UiTooltip content="Today">
                        <UiButton
                            icon="calendar-today"
                            size="sm"
                            @click="toToday"
                        />
                    </UiTooltip>
                </template>
            </UiCalendar>
        </UiPopover>
        <UiTooltip content="Next day">
            <UiButton
                :intent="props.intent"
                :is-grouped="true"
                icon="chevron-right"
                icon-size="1.8em"
                @click="toNextDate"
            />
        </UiTooltip>
    </header>
</template>
