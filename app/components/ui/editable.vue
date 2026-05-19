<script setup lang="ts">
import type { EditableRootProps } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Editable } from 'reka-ui/namespaced'
import { reactiveOmit } from '@vueuse/core'

type RootProps = Omit<EditableRootProps, 'modelValue'>
export type EditableProps = RootProps & {
    class?: ClassValue
}

const model = defineModel<string>()

const props = withDefaults(defineProps<EditableProps>(), {
    submitMode: 'blur',
    autoResize: true,
    asChild: true,
})
const rootProps = reactiveOmit(props, 'class') satisfies RootProps
</script>

<template>
    <Editable.Root
        v-model="model"
        v-bind="rootProps"
    >
        <Editable.Area
            :class="
                cn(
                    'data-disabled:cursor-not-allowed data-disabled:opacity-80',
                    props.class,
                )
            "
        >
            <Editable.Preview />
            <Editable.Input class="outline-none" />
        </Editable.Area>
    </Editable.Root>
</template>
