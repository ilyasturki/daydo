<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Toggle } from 'reka-ui'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import { buttonVariants } from '~/components/ui/button/button-variants'
import Icon from '~/components/ui/icon.vue'

const value = defineModel<boolean>()
const props = defineProps<{
    iconOn: string
    iconOff: string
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
const emit = defineEmits<{
    change: [value: boolean]
    toggleOn: []
    toggleOff: []
}>()

const slots = defineSlots<{
    default?: (props: { state: 'on' | 'off'; icon: string }) => void
}>()

function update(newValue: boolean) {
    emit('change', newValue)
    if (newValue) {
        emit('toggleOn')
    } else {
        emit('toggleOff')
    }
}

const variants = computed(() =>
    buttonVariants({
        intent: props.intent,
        size: props.size,
        isSquared: props.isSquared || !slots.default,
        isGrouped: props.isGrouped,
    }),
)
</script>

<template>
    <Toggle
        v-slot="{ state }"
        v-model="value"
        :name="props.name"
        :required="props.required"
        :disabled="props.disabled"
        :class="variants.outer({ class: props.class })"
        @update:model-value="update"
    >
        <span :class="variants.inner({ class: props.innerClass })">
            <slot
                name="default"
                :state="state"
                :icon="state === 'on' ? props.iconOn : props.iconOff"
            >
                <Icon
                    :name="state === 'on' ? props.iconOn : props.iconOff"
                    class="size-6"
                />
            </slot>
        </span>
    </Toggle>
</template>
