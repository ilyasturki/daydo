<script lang="ts" setup>
import { cva, type VariantProps } from 'class-variance-authority'
import type { InputTypeHTMLAttribute } from 'vue'

const model = defineModel<string>({ required: true })
type InputVariantProps = VariantProps<typeof inputVariants>
interface Props {
    placeholder: string
    type?: InputTypeHTMLAttribute
    size?: InputVariantProps['size']
    variant?: InputVariantProps['variant']
}
const props = withDefaults(defineProps<Props>(), {
    type: 'text',
})

const inputVariants = cva(
    'w-full rounded-xs transition-colors placeholder:italic focus:outline-none',
    {
        defaultVariants: {
            size: 'medium',
            variant: 'default',
        },
        variants: {
            size: {
                medium: 'h-8 px-2',
            },
            variant: {
                default:
                    'bg-gray-200 placeholder:text-gray-400 hover:bg-gray-300 focus:bg-gray-300 dark:bg-gray-800 dark:placeholder:text-gray-500 dark:hover:bg-gray-700 dark:focus:bg-gray-700',
            },
        },
    },
)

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
        :placeholder="placeholder"
        :class="
            cn(
                inputVariants({
                    variant: props.variant,
                    size: props.size,
                }),
                useAttrs().class ?? '',
            )
        "
    />
</template>
