<script lang="ts" setup>
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'

import type { InputVariantProps } from '~/components/ui/input/input-variants'
import { inputVariants } from '~/components/ui/input/input-variants'

export interface TextareaProps {
    name: string | undefined
    placeholder?: string
    autocomplete?: string
    required?: boolean
    readonly?: boolean
    disabled?: boolean
    disableSpellcheck?: boolean

    rows?: number
    autoResize?: boolean
    // limit rows when autoResize is enabled
    maxRows?: number

    intent?: InputVariantProps['intent']
    size?: InputVariantProps['size']
    isGrouped?: InputVariantProps['isGrouped']
    class?: ClassValue
}

const model = defineModel<string | undefined>({ required: true })

const props = withDefaults(defineProps<TextareaProps>(), {
    autocomplete: 'off',
    rows: 8,
})

const textarea = useTemplateRef('textarea')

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
    const borderTop = Number.parseFloat(style.borderTopWidth)
    const borderBottom = Number.parseFloat(style.borderBottomWidth)

    // Calculate desired height based on content
    const contentHeight = textarea.value.scrollHeight + borderTop + borderBottom
    let newHeight = contentHeight
    if (props.maxRows) {
        const lineHeight = Number.parseFloat(style.lineHeight)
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

defineExpose({
    focus: () => {
        textarea.value?.focus()
    },
    select: () => {
        textarea.value?.select()
    },
})
</script>

<template>
    <!-- eslint-disable-next-line vue-a11y/form-control-has-label -->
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
        :spellcheck="!props.disableSpellcheck"
        :rows="props.rows"
        :class="
            inputVariants({
                intent: props.intent,
                size: props.size,
                isGrouped: props.isGrouped,
                class: ['h-auto resize-none leading-7.5', props.class],
            })
        "
    />
</template>

<style>
.textarea {
    overflow-anchor: none;
}
</style>
