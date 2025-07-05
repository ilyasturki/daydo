<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

import type { TaskIntent } from './task.vue'
import { injectTasksRootContext } from './day-task-view.vue'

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
let currentTimeout: undefined | NodeJS.Timeout = undefined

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

function withPopoverProtection(callback: () => void) {
    isTransitioning.value = true
    clearTimeout(currentTimeout)

    callback()

    currentTimeout = setTimeout(() => {
        isTransitioning.value = false
    }, 300)
}

const headerRef = useTemplateRef('headerRef')
const previousButtonRef = useTemplateRef('previousButtonRef')
const { width: headerWidth } = useElementSize(headerRef)
const { width: previousButtonWidth } = useElementSize(previousButtonRef)
const previousButtonWidthScaled = computed(() => {
    return isShrinked ?
            previousButtonWidth.value * 0.8
        :   previousButtonWidth.value
})
</script>

<template>
    <header
        ref="headerRef"
        class="flex"
    >
        <UiTooltip content="Previous day">
            <UiButton
                ref="previousButtonRef"
                :intent="props.intent"
                icon="chevron-left"
                icon-size="1.8em"
                :is-grouped="true"
                aria-label="Previous day"
                @click="toPreviousDate"
            />
        </UiTooltip>
        <UiPopover
            :trigger="{
                intent: props.intent,
                icon: 'calendar',
                isGrouped: true,
                outerClass: 'w-full disabled:opacity-100',
                innerClass: 'gap-3 text-lg',
                iconClass: 'hidden mt-[1px] sm:block',
                disabled: isTransitioning,
            }"
            :trigger-label="formatedDate"
            content-class="w-[var(--reka-popover-trigger-width)] "
        >
            <UiCalendar
                v-model="date"
                calendar-label="Select date"
                :prevent-deselect="true"
                :intent="props.intent"
                :reverse-header="true"
                :class="
                    cn(
                        'relative shadow-lg backdrop-blur-xs',
                        isShrinked ? 'origin-top-left scale-80' : '',
                    )
                "
                :style="{
                    width: `${headerWidth}px`,
                    right: `${previousButtonWidthScaled}px`,
                }"
            />
        </UiPopover>
        <UiTooltip content="Next day">
            <UiButton
                :intent="props.intent"
                :is-grouped="true"
                icon="chevron-right"
                icon-size="1.8em"
                aria-label="Next day"
                @click="toNextDate"
            />
        </UiTooltip>
    </header>
</template>
