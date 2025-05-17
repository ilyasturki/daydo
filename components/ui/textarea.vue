<script lang="ts" setup>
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
    // logger.debug('adjustHeight')
    if (!props.autoResize) return

    await nextTick()

    if (!textarea.value) {
        return
    }

    // Save the current scroll position
    const prevY = window.scrollY

    // Shrink the textarea if text has been removed
    textarea.value.style.minHeight = `auto`

    // Add the border to not have a scrollbar
    const style = getComputedStyle(textarea.value)
    const borderTop = parseFloat(style.borderTopWidth)
    const borderBottom = parseFloat(style.borderBottomWidth)

    // Set the height to match the scrollHeight
    textarea.value.style.minHeight = `${textarea.value.scrollHeight + borderTop + borderBottom}px`

    // Keep the scroll position that minHeight = `auto` may change
    window.scrollTo(0, prevY)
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
    () => {
        if (props.autoResize) {
            adjustHeight()
            return
        }

        if (textarea.value) {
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
            inputVariants({
                intent: props.intent,
                size: props.size,
                class: cn('h-auto resize-none py-2', props.class),
            })
        "
    />
</template>

<style>
.textarea {
    overflow-anchor: none;
}
</style>
