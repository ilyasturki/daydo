<script lang="ts" setup>
import type { InputVariantProps } from './input-variants'
import { inputVariants } from './input-variants'

const model = defineModel<string | undefined>({ required: true })

export type InputProps = {
    name: string | undefined
    type?: 'text' | 'password' | 'email'
    placeholder?: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean

    intent?: InputVariantProps['intent']
    size?: InputVariantProps['size']
    isGrouped?: InputVariantProps['isGrouped']
    class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<InputProps>(), {
    type: 'text',
    autocomplete: 'off',
    required: false,
    readonly: false,
    disabled: false,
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
