<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

const model = defineModel<string>({ required: true })

export type InputProps = {
    name: string | undefined
    type?: 'text' | 'password' | 'email'
    placeholder?: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean

    size?: InputVariantProps['size']
    variant?: InputVariantProps['variant']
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
            cn(
                inputVariants({
                    size: props.size,
                    variant: props.variant,
                }),
                props.class,
            )
        "
    />
</template>

<style>
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px white inset !important;
    box-shadow: 0 0 0 1000px white inset !important;
    -webkit-text-fill-color: #000 !important;
}

/* Firefox */
input:-moz-autofill {
    box-shadow: 0 0 0 1000px white inset !important;
    -moz-text-fill-color: #000 !important;
}
</style>
