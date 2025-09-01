<script setup lang="ts">
import { Dialog } from 'reka-ui/namespaced'

const props = defineProps<{
    title: string
    description?: string
}>()
</script>

<template>
    <header class="space-y-1">
        <Dialog.Title class="text-lg font-semibold">
            {{ props.title }}
        </Dialog.Title>

        <Dialog.Description
            v-if="props.description"
            class="text-sm font-semibold text-foreground/70"
        >
            {{ props.description }}
        </Dialog.Description>
    </header>
</template>
