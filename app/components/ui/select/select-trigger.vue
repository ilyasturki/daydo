<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Select } from 'reka-ui/namespaced'

import type { ButtonVariantProps } from '~/components/ui/button/button-variants'
import Button from '~/components/ui/button/button.vue'
import { injectSelectContext } from './select.vue'

const props = defineProps<{
    // Override SelectValue content
    value?: string

    isSquared?: ButtonVariantProps['isSquared']
    isGrouped?: ButtonVariantProps['isGrouped']

    class?: ClassValue
}>()

const { label, placeholder, intent, size } = injectSelectContext()
</script>

<template>
    <Select.Trigger
        :aria-label="label"
        :as-child="true"
    >
        <!-- TODO: icon should not be put on the button but on the Select.Icon -->
        <Button
            icon="chevron-down"
            icon-position="end"
            icon-class="fixed-h-5 fixed-w-5"
            :intent="intent"
            :size="size"
            :is-squared="props.isSquared"
            :is-grouped="props.isGrouped"
            :class="props.class"
            inner-class="justify-between"
        >
            <Select.Value
                :placeholder="placeholder"
                class="overflow-hidden text-ellipsis"
            >
                <template v-if="props.value">
                    {{ props.value }}
                </template>
            </Select.Value>
        </Button>
    </Select.Trigger>
</template>
