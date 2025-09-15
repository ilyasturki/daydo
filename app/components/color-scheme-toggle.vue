<script lang="ts" setup>
import { capitalCase } from 'change-case'
import { useColorMode, useCycleList } from '@vueuse/core'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import ToggleState from '~/components/ui/toggle-state.vue'

const props = defineProps<{
    disableAuto?: boolean
    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
}>()

const { store } = useColorMode({
    attribute: 'data-theme',
})

const themeList = computed<('light' | 'dark' | 'auto')[]>(() => {
    return props.disableAuto ? ['light', 'dark'] : ['light', 'dark', 'auto']
})

if (store.value === 'auto' && props.disableAuto) {
    store.value = 'light'
}
const { state, next } = useCycleList(themeList, {
    initialValue: store.value,
})

watchEffect(() => (store.value = state.value))

const iconMap: Record<'light' | 'dark' | 'auto', string> = {
    light: 'sun',
    dark: 'moon',
    auto: 'system',
}
const icon = computed(() => iconMap[store.value])
</script>

<template>
    <ToggleState
        :state="store"
        :icon="icon"
        :intent="props.intent"
        :size="props.size"
        @click="next()"
    >
        {{ capitalCase(store) }}
    </ToggleState>
</template>
