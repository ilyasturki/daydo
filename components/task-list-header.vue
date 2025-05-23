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
    <header
        class="flex *:relative *:not-first:*:rounded-s-none *:not-first:*:border-l-1 *:not-last:*:rounded-e-none *:not-last:*:border-r-1"
    >
        <UiTooltip
            v-if="showNavigation"
            content="Previous day"
        >
            <UiButton
                icon="chevron-left"
                icon-size="1.8em"
                @click="emit('toPreviousDay')"
            />
        </UiTooltip>
        <UiButton
            class="flex-auto text-lg"
            @click="emit('toCurrentDay')"
        >
            {{ formatedDate }}
        </UiButton>
        <UiTooltip
            v-if="showNavigation"
            content="Next day"
        >
            <UiButton
                icon="chevron-right"
                icon-size="1.8em"
                @click="emit('toNextDay')"
            />
        </UiTooltip>
    </header>
</template>
