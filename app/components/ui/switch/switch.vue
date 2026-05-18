<script lang="ts" setup>
import type { SwitchRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'
import { useForwardProps } from 'reka-ui'
import { Switch } from 'reka-ui/namespaced'
import { reactiveOmit } from '@vueuse/core'

import { switchVariants } from './switch-variants'

type SwitchModel = boolean
export type SwitchProps = SwitchRootProps & {
    class?: ClassValue
    thumbClass?: ClassValue
}

const switchStateModel = defineModel<SwitchModel>({ required: true })
const props = defineProps<SwitchProps>()
const forwardedProps = useForwardProps(
    reactiveOmit(props, 'class', 'thumbClass', 'modelValue'),
)

const { root, thumb } = switchVariants()
</script>

<template>
    <Switch.Root
        v-model="switchStateModel"
        v-bind="forwardedProps"
        :class="root({ class: props.class })"
    >
        <Switch.Thumb :class="thumb({ class: props.thumbClass })" />
    </Switch.Root>
</template>
