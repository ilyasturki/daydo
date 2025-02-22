<script lang="ts" setup>
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

defineSlots<{
    default: void
}>()

const textVariants = cva('', {
    defaultVariants: {
        variant: 'default',
    },
    variants: {
        variant: {
            default: '',
            subheading: 'text-xl text-gray-900 dark:text-gray-100',
        },
    },
})

interface TextVariantProps extends VariantProps<typeof textVariants> {}

// Define props
const props = withDefaults(
    defineProps<{
        as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label' | 'p'
        variant?: TextVariantProps['variant']
    }>(),
    {
        as: 'p',
    },
)
</script>

<template>
    <component
        :is="props.as"
        :class="
            cn(textVariants({ variant: props.variant }), useAttrs().class ?? '')
        "
    >
        <slot />
    </component>
</template>
