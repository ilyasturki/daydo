<script lang="ts" setup>
import type { LabelProps as RekaLabelProps } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Label, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'

import type { TextVariantProps } from '~/components/ui/text/text-variants'
import { textVariants } from '~/components/ui/text/text-variants'

export type LabelProps = RekaLabelProps & {
    intent?: TextVariantProps['intent']
    size?: TextVariantProps['size']
    class?: ClassValue
}

const props = defineProps<LabelProps>()

defineSlots<{
    default: () => void
}>()

const forwardedProps = useForwardProps(
    reactiveOmit(props, 'intent', 'size', 'class'),
)
</script>

<template>
    <Label
        v-bind="forwardedProps"
        :class="
            textVariants({
                intent: props.intent,
                size: props.size,
                class: [
                    'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                    props.class,
                ],
            })
        "
    >
        <slot />
    </Label>
</template>
