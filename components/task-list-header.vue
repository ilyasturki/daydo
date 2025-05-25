<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'

const props = withDefaults(
    defineProps<{
        date: Temporal.PlainDate
        showNavigation?: boolean
    }>(),
    { showNavigation: true },
)
const emit = defineEmits<{
    toCurrentDay: []
    toPreviousDay: []
    toNextDay: []
}>()

const { language } = useNavigatorLanguage()
const formatedDate = computed(() => {
    return props.date.toLocaleString(language.value || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})
</script>

<template>
    <header class="flex">
        <UiTooltip
            v-if="showNavigation"
            content="Previous day"
        >
            <UiButton
                icon="chevron-left"
                icon-size="1.8em"
                :is-grouped="true"
                @click="emit('toPreviousDay')"
            />
        </UiTooltip>
        <UiButton
            :is-grouped="true"
            outer-class="grow"
            inner-class="text-lg"
            @click="emit('toCurrentDay')"
        >
            {{ formatedDate }}
        </UiButton>
        <UiTooltip
            v-if="showNavigation"
            content="Next day"
        >
            <UiButton
                :is-grouped="true"
                icon="chevron-right"
                icon-size="1.8em"
                @click="emit('toNextDay')"
            />
        </UiTooltip>
    </header>
</template>
