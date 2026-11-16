<script lang="ts" setup>
import type { PrimitiveProps } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Primitive } from 'reka-ui'

import type { TextVariantProps } from './text-variants'
import { textVariants } from './text-variants'

export type TextProps = PrimitiveProps & {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label' | 'p' | 'span'

    intent?: TextVariantProps['intent']
    size?: TextVariantProps['size']
    class?: ClassValue
}

const props = withDefaults(defineProps<TextProps>(), {
    as: 'span',
})

defineSlots<{
    default: () => void
}>()
</script>

<template>
    <Primitive
        :as="props.as"
        :as-child="props.asChild"
        :class="
            textVariants({
                intent: props.intent,
                size: props.size,
                class: props.class,
            })
        "
    >
        <slot />
    </Primitive>
</template>
