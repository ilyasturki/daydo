<script lang="ts" setup>
import type { SeparatorProps as RekaSeparatorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { Separator, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'

import type { SeparatorVariantProps } from './separator-variants'
import { labelSeparatorVariants, separatorVariants } from './separator-variants'

export type SeparatorProps = RekaSeparatorProps & {
    label?: string
    size?: SeparatorVariantProps['size']
    color?: SeparatorVariantProps['color']
    class?: HTMLAttributes['class']
    labelClass?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SeparatorProps>(), {
    orientation: 'horizontal',
    decorative: false,
})

const forwardedProps = useForwardProps(
    reactiveOmit(props, 'label', 'size', 'class'),
)
</script>

<template>
    <Separator
        v-bind="forwardedProps"
        :class="
            separatorVariants({
                size: props.size,
                color: props.color,
                class: props.class,
            })
        "
    >
        <p
            v-if="props.label"
            :class="
                labelSeparatorVariants({
                    orientation: props.orientation,
                    class: props.labelClass,
                })
            "
        >
            {{ props.label }}
        </p>
    </Separator>
</template>
