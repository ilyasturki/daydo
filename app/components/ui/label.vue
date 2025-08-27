<script lang="ts" setup>
import type { TextVariantProps } from '~/components/ui/text/text-variants'
import type { LabelProps as RekaLabelProps } from 'reka-ui'
import { textVariants } from '~/components/ui/text/text-variants'
import { useForwardProps } from 'reka-ui'

export type LabelProps = RekaLabelProps & {
    intent?: TextVariantProps['intent']
    size?: TextVariantProps['size']
    class?: HTMLAttributes['class']
}

const props = defineProps<LabelProps>()
const forwardedProps = useForwardProps(
    reactiveOmit(props, 'intent', 'size', 'class'),
)

defineSlots<{
    default: void
}>()
</script>

<template>
    <Label
        v-bind="forwardedProps"
        :class="
            textVariants({
                intent: props.intent,
                size: props.size,
                class: cn(
                    'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
                    props.class,
                ),
            })
        "
    >
        <slot />
    </Label>
</template>
