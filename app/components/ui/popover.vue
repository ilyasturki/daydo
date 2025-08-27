<script setup lang="ts">
import type { ButtonHTMLAttributes } from 'vue'

import type { ButtonProps } from './button/button.vue'

export type PopoverProps = {
    triggerLabel?: string
    trigger?: ButtonProps & ButtonHTMLAttributes
    closeButton?: boolean

    contentClass?: HTMLAttributes['class']
    contentStyle?: HTMLAttributes['style']
}

const props = withDefaults(defineProps<PopoverProps>(), {
    closeButton: false,
})
defineSlots<{
    default: void
}>()
</script>

<template>
    <PopoverRoot>
        <PopoverTrigger as-child>
            <UiButton v-bind="props.trigger">
                {{ triggerLabel }}
            </UiButton>
        </PopoverTrigger>
        <PopoverPortal>
            <PopoverContent
                side="bottom"
                :side-offset="4"
                :class="cn('shadow-lg', props.contentClass)"
                :style="props.contentStyle"
            >
                <slot />
            </PopoverContent>
        </PopoverPortal>
    </PopoverRoot>
</template>
