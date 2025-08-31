<script lang="ts" setup>
import type { SeparatorProps as RekaSeparatorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { Separator, useForwardProps } from 'reka-ui'

import type { TextProps } from '~/components/ui/text/text.vue'
import type { SeparatorVariantProps } from './separator-variants'
import Text from '~/components/ui/text/text.vue'
import { labelSeparatorVariants, separatorVariants } from './separator-variants'

export type SeparatorProps = RekaSeparatorProps & {
    label?: string
    labelProps?: TextProps
    size?: SeparatorVariantProps['size']
    color?: SeparatorVariantProps['color']
    class?: HTMLAttributes['class']
    labelClass?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SeparatorProps>(), {
    labelProps: () => ({ intent: 'muted' }),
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
        <Text
            v-if="props.label"
            v-bind="props.labelProps"
            :class="
                labelSeparatorVariants({
                    orientation: props.orientation,
                    class: props.labelClass,
                })
            "
        >
            {{ props.label }}
        </Text>
    </Separator>
</template>
