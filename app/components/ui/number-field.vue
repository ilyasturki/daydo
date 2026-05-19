<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { NumberField } from 'reka-ui/namespaced'

import type { InputVariantProps } from './input/input-variants'
import { inputVariants } from './input/input-variants'

export interface NumberFieldProps {
    id?: string
    name?: string
    placeholder?: string
    min?: number
    max?: number
    step?: number
    required?: boolean
    readonly?: boolean
    disabled?: boolean

    intent?: InputVariantProps['intent']
    size?: InputVariantProps['size']
    isGrouped?: InputVariantProps['isGrouped']

    class?: ClassValue
}

const model = defineModel<number | undefined>()

const props = withDefaults(defineProps<NumberFieldProps>(), {
    step: 1,
})
</script>

<template>
    <NumberField.Root
        :id="props.id"
        v-model="model"
        :name="props.name"
        :readonly="props.readonly"
        :min="props.min"
        :max="props.max"
        :step="props.step"
        :required="props.required"
        :disabled="props.disabled"
        :invert-wheel-change="true"
    >
        <NumberField.Input
            :placeholder="props.placeholder"
            :class="
                inputVariants({
                    intent: props.intent,
                    size: props.size,
                    isGrouped: props.isGrouped,
                    class: props.class,
                })
            "
        />
    </NumberField.Root>
</template>
