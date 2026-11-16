<script setup lang="ts" generic="State extends string">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import Button from '~/components/ui/button/button.vue'

const props = defineProps<{
    state: State
    name?: string
    required?: boolean
    disabled?: boolean

    intent?: ButtonVariantProps['intent']
    size?: ButtonVariantProps['size']
    isSquared?: ButtonVariantProps['isSquared']
    isGrouped?: ButtonVariantProps['isGrouped']
    class?: ClassValue
    innerClass?: ClassValue
}>()

defineSlots<{ default: () => void }>()
</script>

<template>
    <Button
        :data-state="props.state"
        :name="props.name"
        :required="props.required"
        :disabled="props.disabled"
        :intent="props.intent"
        :size="props.size"
        :is-squared="props.isSquared"
        :is-grouped="props.isGrouped"
        :class="props.class"
        :inner-class="props.innerClass"
    >
        <slot />
    </Button>
</template>
