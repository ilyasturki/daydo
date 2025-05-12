<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { useForwardProps, type SwitchRootProps } from 'reka-ui'

type SwitchModel = boolean
export type SwitchProps = SwitchRootProps & {
    class?: HTMLAttributes['class']
}

const switchStateModel = defineModel<SwitchModel>({ required: true })
const props = defineProps<SwitchProps>()
const forwardedProps = useForwardProps(
    reactiveOmit(props, 'class', 'modelValue'),
)
</script>

<template>
    <SwitchRoot
        v-model="switchStateModel"
        v-bind="forwardedProps"
        :class="
            cn(
                'flex h-5 w-10 p-[3px]',
                'transition-all',
                'bg-primary-300 data-[state=checked]:bg-primary-800',
                'dark:bg-primary-700 data-[state=checked]:dark:bg-primary-200',
                props.class,
            )
        "
    >
        <SwitchThumb
            :class="
                cn(
                    'w-3.5',
                    'transition-all data-[state=checked]:translate-x-5',
                    'bg-white data-[state=checked]:bg-white',
                    'dark:bg-primary-200 data-[state=checked]:dark:bg-primary-900',
                )
            "
        />
    </SwitchRoot>
</template>
