<script lang="ts" setup>
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

type TextVariantProps = VariantProps<typeof textVariants>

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

defineSlots<{
    default: void
}>()

const textVariants = cva('', {
    defaultVariants: {
        variant: 'default',
    },
    variants: {
        variant: {
            default: 'text-base',
            subheading: 'text-xl',

            placeholder: 'font-semibold text-gray-400',
            error: 'text-sm font-medium text-red-600',
        },
    },
})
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
