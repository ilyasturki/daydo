<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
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
            cn(
                separatorVariants({
                    size: props.size,
                    color: props.color,
                }),
                props.class,
            )
        "
    >
        <UiText
            v-if="props.label"
            v-bind="props.labelProps"
            :class="
                cn(labelSeparatorVariants({ orientation: props.orientation }))
            "
        >
            {{ props.label }}
        </UiText>
    </Separator>
</template>
