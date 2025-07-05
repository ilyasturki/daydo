<script lang="ts" setup>
import type { InputVariantProps } from '@/components/ui/input/input-variants'
import { inputVariants } from '@/components/ui/input/input-variants'

const model = defineModel<string | undefined>({ required: true })

export type TextareaProps = {
    name: string | undefined
    placeholder?: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean
    spellcheck?: boolean

    rows?: number
    autoResize?: boolean
    // limit rows when autoResize is enabled
    maxRows?: number

    intent?: InputVariantProps['intent']
    size?: InputVariantProps['size']
    isGrouped?: InputVariantProps['isGrouped']
    class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<TextareaProps>(), {
    autocomplete: 'off',
    required: false,
    readonly: false,
    disabled: false,
    spellcheck: true,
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

    // Calculate desired height based on content
    const contentHeight = textarea.value.scrollHeight + borderTop + borderBottom
    let newHeight = contentHeight
    if (props.maxRows) {
        const lineHeight = parseFloat(style.lineHeight)
        const maxHeight = lineHeight * props.maxRows + borderTop + borderBottom
        newHeight = Math.min(contentHeight, maxHeight)
        textarea.value.style.maxHeight = `${maxHeight}px`
    } else {
        textarea.value.style.maxHeight = ''
    }
    textarea.value.style.minHeight = `${newHeight}px`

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
            textarea.value.style.maxHeight = ''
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
        :spellcheck="props.spellcheck"
        :rows="props.rows"
        :class="
            inputVariants({
                intent: props.intent,
                size: props.size,
                isGrouped: props.isGrouped,
                class: cn('h-auto resize-none leading-7.5', props.class),
            })
        "
    />
</template>

<style>
.textarea {
    overflow-anchor: none;
}
</style>
