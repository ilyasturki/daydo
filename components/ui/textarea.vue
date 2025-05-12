<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import {
    inputVariants,
    type InputVariantProps,
} from '@/components/ui/input/input-variants'

const model = defineModel<string>({ required: true })

export type TextareaProps = {
    name: string | undefined
    placeholder?: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean

    rows?: number
    autoResize?: boolean

    intent?: InputVariantProps['intent']
    size?: InputVariantProps['size']
    class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<TextareaProps>(), {
    autocomplete: 'off',
    required: false,
    readonly: false,
    disabled: false,
    rows: 8,
    autoResize: false,
})

const textarea = useTemplateRef('textarea')
defineExpose({
    focus: () => {
        textarea.value?.focus()
    },
    select: () => {
        textarea.value?.select()
    },
})

// Auto-resize function
async function adjustHeight() {
    if (!props.autoResize) return

    await nextTick()

    if (!textarea.value) {
        return
    }

    textarea.value.style.height = `auto`
    // Set the height to match the scrollHeight
    textarea.value.style.height = `${textarea.value.scrollHeight + 3}px`
}
watch(
    model,
    () => {
        if (props.autoResize) adjustHeight()
    },
    { immediate: true },
)

watch(
    () => props.autoResize,
    (newValue) => {
        if (newValue) {
            adjustHeight()
        } else if (textarea.value) {
            // Reset height if autoResize is turned off
            textarea.value.style.height = 'auto'
        }
    },
)
</script>

<template>
    <textarea
        ref="textarea"
        v-model="model"
        :name="props.name"
        :placeholder="props.placeholder"
        :required="props.required"
        :autocomplete="props.autocomplete"
        :readonly="props.readonly"
        :disabled="props.disabled"
        autocorrect="on"
        :spellcheck="true"
        :rows="props.rows"
        :class="
            cn(
                inputVariants({
                    intent: props.intent,
                    size: props.size,
                }),
                'h-auto max-h-92 resize-none py-2',
                props.class,
            )
        "
        @input="adjustHeight"
    />
</template>
