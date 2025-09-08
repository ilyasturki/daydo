<script lang="ts" setup>
import { useColorMode } from '@vueuse/core'

import Icon from '~/components/ui/icon.vue'
import ToggleState from '~/components/ui/toggle-state.vue'

const { store: mode } = useColorMode({
    attribute: 'data-theme',
})

const { state, next } = useCycleList(['light', 'dark', 'auto'] as const, {
    initialValue: mode,
})

watchEffect(() => (mode.value = state.value))

const iconMap: Record<'light' | 'dark' | 'auto', string> = {
    light: 'sun',
    dark: 'moon',
    auto: 'system',
}
const icon = computed(() => iconMap[mode.value])
</script>

<template>
    <ToggleState
        :state="mode"
        @click="() => next()"
    >
        <Icon
            :name="icon"
            class="size-6"
        />
        {{ mode }}
    </ToggleState>
</template>
