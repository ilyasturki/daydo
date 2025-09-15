<script lang="ts" setup>
import { capitalCase } from 'change-case'
import { useColorMode, useCycleList } from '@vueuse/core'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import Icon from '~/components/ui/icon.vue'
import ToggleState from '~/components/ui/toggle-state.vue'

const props = defineProps<{
    disableAuto?: boolean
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
        :size="props.size"
        @click="next()"
    >
        <Icon
            :name="icon"
            class="size-6"
        />
        {{ capitalCase(store) }}
    </ToggleState>
</template>
