<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

import type { InputVariantProps } from './input-variants'
import { inputVariants } from './input-variants'

export interface InputProps {
    name: string | undefined
    type?: 'text' | 'password' | 'email'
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
    class?: HTMLAttributes['class']
}

const model = defineModel<string | undefined>({ required: true })

const props = withDefaults(defineProps<InputProps>(), {
    type: 'text',
    autocomplete: 'off',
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
    isGrouped:: {{ props.isGrouped }}
    <!-- eslint-disable-next-line vue-a11y/form-control-has-label -->
    <input
        ref="input"
        v-model="model"
        :name="props.name"
        :type="props.type"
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
