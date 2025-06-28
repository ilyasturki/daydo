<script lang="ts" setup>
import {
    useForwardProps,
    type SeparatorProps as RekaSeparatorProps,
} from 'reka-ui'
import {
    separatorVariants,
    labelSeparatorVariants,
    type SeparatorVariantProps,
} from './separator-variants'
import type { TextProps } from '@/components/ui/text/text.vue'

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
        <UiText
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
        </UiText>
    </Separator>
</template>
