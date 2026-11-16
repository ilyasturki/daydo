<script setup lang="ts">
import { VisuallyHidden } from 'reka-ui'
import { Dialog } from 'reka-ui/namespaced'

const props = defineProps<{
    title: string
    description?: string
    isDescriptionHidden?: boolean
}>()
defineSlots<{
    title: () => void
    description: () => void
}>()
</script>

<template>
    <header class="space-y-1">
        <Dialog.Title class="text-lg font-semibold">
            <slot name="title">
                {{ props.title }}
            </slot>
        </Dialog.Title>

        <VisuallyHidden
            v-if="props.isDescriptionHidden"
            :as-child="true"
        >
            <Dialog.Description
                v-if="props.description"
                class="text-sm font-semibold text-foreground/70"
            >
                <slot name="description">
                    {{ props.description }}
                </slot>
            </Dialog.Description>
        </VisuallyHidden>
        <Dialog.Description
            v-else
            class="text-sm font-semibold text-foreground/70"
        >
            <slot name="description">
                {{ props.description }}
            </slot>
        </Dialog.Description>
    </header>
</template>
