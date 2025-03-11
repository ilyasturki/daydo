<script lang="ts" setup>
const model = defineModel<string>({ required: true })

export interface InputProps {
    placeholder: string
    autocomplete?: string
    required?: boolean
    size?: InputVariantProps['size']
    variant?: InputVariantProps['variant']
}
const props = withDefaults(defineProps<InputProps>(), {
    autocomplete: 'off',
    required: false,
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
        type="text"
        :placeholder="props.placeholder"
        :required="props.required"
        :autocomplete="props.autocomplete"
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
