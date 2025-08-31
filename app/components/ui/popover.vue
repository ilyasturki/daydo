<script setup lang="ts">
import type { ButtonHTMLAttributes, HTMLAttributes } from 'vue'
import { Popover } from 'reka-ui/namespaced'

import type { ButtonProps } from './button/button.vue'
import Button from '~/components/ui/button/button.vue'

export interface PopoverProps {
    triggerLabel?: string
    trigger?: ButtonProps & ButtonHTMLAttributes

    contentClass?: HTMLAttributes['class']
    contentStyle?: HTMLAttributes['style']
}

const props = defineProps<PopoverProps>()
defineSlots<{
    default: void
}>()
</script>

<template>
    <Popover.Root>
        <Popover.Trigger :as-child="true">
            <Button v-bind="props.trigger">
                {{ triggerLabel }}
            </Button>
        </Popover.Trigger>
        <Popover.Portal>
            <Popover.Content
                side="bottom"
                :side-offset="4"
                :class="cn('shadow-lg', props.contentClass)"
                :style="props.contentStyle"
            >
                <slot />
            </Popover.Content>
        </Popover.Portal>
    </Popover.Root>
</template>
