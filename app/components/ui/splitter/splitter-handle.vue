<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Splitter } from 'reka-ui/namespaced'

import { tv } from '~/utils/tailwind'

const props = defineProps<{
    class?: ClassValue
}>()

const variants = tv({
    base: [
        'bg-foreground',

        'data-[orientation=horizontal]:w-[1px] data-[orientation=vertical]:h-[1px]',

        // HOVER STATE
        'data-[state=hover]:bg-orange',
        'data-[state=hover]:data-[orientation=horizontal]:w-1 data-[state=hover]:data-[orientation=vertical]:h-1',
        // wait 400 ms before starting hover transition
        'data-[state=hover]:transition-[width,height,background-color]',
        'data-[state=hover]:delay-400',
        'data-[state=hover]:duration-0',

        // DRAG STATE
        'data-[state=drag]:bg-orange',
        'data-[state=drag]:data-[orientation=horizontal]:w-1 data-[state=drag]:data-[orientation=vertical]:h-1',
    ],
    defaultVariants: {
        intent: 'default',
    },
    variants: {
        intent: {
            default: undefined,
        },
    },
})
</script>

<template>
    <Splitter.ResizeHandle :class="variants({ class: props.class })" />
</template>
