<script lang="ts" setup>
import { capitalCase } from 'change-case'
import { useCycleList } from '@vueuse/core'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import type { ColorMode } from '~/composables/use-color-scheme'
import ToggleState from '~/components/ui/toggle-state.vue'
import { useColorScheme } from '~/composables/use-color-scheme'

const props = defineProps<{
    disableAuto?: boolean
    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
}>()

const { mode, setMode } = useColorScheme()

const themeList = computed<ColorMode[]>(() => {
    return props.disableAuto ? ['light', 'dark'] : ['light', 'dark', 'auto']
})

if (mode.value === 'auto' && props.disableAuto) {
    setMode('light')
}
const { state, next } = useCycleList(themeList, {
    initialValue: mode.value,
})

watchEffect(() => setMode(state.value))

const iconMap: Record<ColorMode, string> = {
    light: 'sun',
    dark: 'moon',
    auto: 'system',
}
const icon = computed(() => iconMap[mode.value])
</script>

<template>
    <ToggleState
        :state="mode"
        :icon="icon"
        :intent="props.intent"
        :size="props.size"
        @click="next()"
    >
        {{ capitalCase(mode) }}
    </ToggleState>
</template>
