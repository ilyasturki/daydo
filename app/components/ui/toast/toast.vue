<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'
import { Toast } from 'reka-ui/namespaced'

import type { ToastVariants } from './toast-variants'
import Button from '~/components/ui/button/button.vue'
import Icon from '~/components/ui/icon.vue'
import { toastVariants } from './toast-variants'

const props = defineProps<{
    title: string
    description?: string
    icon?: string

    intent?: ToastVariants['intent']
    class?: ClassValue
}>()
const emit = defineEmits<{
    dismiss: []
}>()

const { root, title, description, icon, closeButton } = toastVariants({
    intent: props.intent,
})
</script>

<template>
    <Toast.Root
        :class="root({ class: props.class })"
        @dismiss="emit('dismiss')"
    >
        <Toast.Title :class="title()">
            <Icon
                v-if="props.icon"
                :name="props.icon"
                :class="icon()"
            />
            {{ props.title }}
        </Toast.Title>
        <Toast.Description
            v-if="props.description"
            :class="description()"
        >
            {{ props.description }}
        </Toast.Description>

        <Toast.Close :as-child="true">
            <Button
                intent="ghost"
                size="xs"
                icon="close"
                :is-squared="true"
                :class="closeButton()"
            />
        </Toast.Close>
    </Toast.Root>
</template>
