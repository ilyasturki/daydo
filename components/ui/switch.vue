<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { useForwardProps, type SwitchRootProps } from 'reka-ui'
import { switchVariants } from './switch/switch-variants'

type SwitchModel = boolean
export type SwitchProps = SwitchRootProps & {
    class?: HTMLAttributes['class']
    thumbClass?: HTMLAttributes['class']
}

const switchStateModel = defineModel<SwitchModel>({ required: true })
const props = defineProps<SwitchProps>()
const forwardedProps = useForwardProps(
    reactiveOmit(props, 'class', 'modelValue'),
)

const { root, thumb } = switchVariants()
</script>

<template>
    <SwitchRoot
        v-model="switchStateModel"
        v-bind="forwardedProps"
        :class="root({ class: props.class })"
    >
        <SwitchThumb :class="thumb({ class: props.thumbClass })" />
    </SwitchRoot>
</template>
