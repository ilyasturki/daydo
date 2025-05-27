<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'

const date = defineModel<Temporal.PlainDate>('date', {
    required: true,
})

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
</script>

<template>
    <header class="flex">
        <UiTooltip content="Previous day">
            <UiButton
                icon="chevron-left"
                icon-size="1.8em"
                :is-grouped="true"
                @click="toPreviousDate"
            />
        </UiTooltip>
        <!-- <UiButton
            :is-grouped="true"
            outer-class="grow"
            inner-class="text-lg"
        >
            {{ formatedDate }}
        </UiButton> -->
        <UiPopover
            :trigger="{
                isGrouped: true,
                outerClass: 'grow',
                innerClass: 'text-lg',
            }"
            :trigger-label="formatedDate"
        >
            <UiCalendar v-model="date" />
        </UiPopover>
        <UiTooltip content="Next day">
            <UiButton
                :is-grouped="true"
                icon="chevron-right"
                icon-size="1.8em"
                @click="toNextDate"
            />
        </UiTooltip>
    </header>
</template>
