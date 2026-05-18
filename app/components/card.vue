<script lang="ts" setup>
import type { VariantProps } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'

import { tv } from '~/utils/tailwind'

const props = defineProps<{
    as: string
    title: string
    description?: string

    intent?: CardVariantProps['intent']
    class?: ClassValue
}>()
defineSlots<{ default: [] }>()

export type CardVariantProps = VariantProps<typeof cardVariants>

const cardVariants = tv({
    base: 'space-y-15 rounded-md border-2 p-5 shadow-brutal',
    defaultVariants: {
        intent: 'solid',
    },
    variants: {
        intent: {
            blur: 'border-solid-border bg-solid-background/15 text-solid-text shadow-solid-shadow backdrop-blur-[4px] dark:bg-solid-background/40',
            solid: 'border-solid-border bg-solid-background text-solid-text shadow-solid-shadow',
        },
    },
})
</script>

<template>
    <component
        :is="props.as"
        :class="
            cardVariants({
                intent: props.intent,
                class: props.class,
            })
        "
    >
        <header class="space-y-2">
            <h1 class="text-3xl font-bold">{{ props.title }}</h1>
            <h2
                v-if="props.description"
                class="font-semibold text-muted-foreground"
            >
                {{ props.description }}
            </h2>
        </header>

        <slot />
    </component>
</template>
