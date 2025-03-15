<script lang="ts" setup>
const model = defineModel<string>({ required: true })

export interface InputProps {
    type?: 'text' | 'password' | 'email'
    placeholder: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean
    size?: InputVariantProps['size']
    variant?: InputVariantProps['variant']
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
                useAttrs().class ?? '',
            )
        "
    />
</template>
