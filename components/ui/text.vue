<script lang="ts" setup>
import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'

type TextVariantProps = VariantProps<typeof textVariants>
type TextProps = PrimitiveProps & {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label' | 'p'

    variant?: TextVariantProps['variant']
    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<TextProps>(), {
    as: 'p',
})

defineSlots<{
    default: void
}>()

const textVariants = cva('flex items-center gap-1', {
    defaultVariants: {
        variant: 'default',
    },
    variants: {
        variant: {
            default: 'text-base',
            'page-title': 'text-3xl font-bold',
            subheading: 'text-xl',

            tooltip: 'text-sm font-medium',

            placeholder: 'font-semibold text-gray-400',
            error: 'text-sm font-medium text-red-600 dark:text-red-400',
        },
    },
})
</script>

<template>
    <Primitive
        :as="props.as"
        :as-child="props.asChild"
        :class="cn(textVariants({ variant: props.variant }), props.class)"
    >
        <slot />
    </Primitive>
</template>
