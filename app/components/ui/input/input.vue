<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'

import type { InputVariantProps } from './input-variants'
import { inputVariants } from './input-variants'

export interface InputProps {
    name: string | undefined
    type?: 'text' | 'search' | 'password' | 'email' | 'url'
    placeholder?: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean
    minLength?: number
    maxLength?: number

    intent?: InputVariantProps['intent']
    size?: InputVariantProps['size']
    isGrouped?: InputVariantProps['isGrouped']
    class?: ClassValue
}

const model = defineModel<string | undefined>({ required: true })

const props = withDefaults(defineProps<InputProps>(), {
    type: 'text',
    autocomplete: 'off',
})

const inputMode = computed(() => {
    return props.type === 'password' ? 'text' : props.type
})

const input = useTemplateRef('input')
defineExpose({
    focus: () => {
        input.value?.focus()
    },
    select: () => {
        input.value?.select()
    },
})
</script>

<template>
    <!-- eslint-disable-next-line vue-a11y/form-control-has-label -->
    <input
        ref="input"
        v-model="model"
        :name="props.name"
        :type="props.type"
        :inputmode="inputMode"
        :placeholder="props.placeholder"
        :required="props.required"
        :autocomplete="props.autocomplete"
        :readonly="props.readonly"
        :disabled="props.disabled"
        :minlength="props.minLength"
        :maxlength="props.maxLength"
        :class="
            inputVariants({
                intent: props.intent,
                size: props.size,
                isGrouped: props.isGrouped,
                class: props.class,
            })
        "
    />
</template>
