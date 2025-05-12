<script setup lang="ts">
const props = defineProps<{
    title?: string
    description?: string
}>()

const isVisible = computed(() => {
    return props.title || props.description
})
</script>
<template>
    <header v-if="isVisible">
        <UiText
            v-if="props.title"
            as-child
            intent="title"
            size="lg"
        >
            <DialogTitle>
                {{ props.title }}
            </DialogTitle>
        </UiText>

        <UiText
            v-if="props.description"
            as-child
            intent="muted"
            size="sm"
        >
            <DialogDescription>
                {{ props.description }}
            </DialogDescription>
        </UiText>
    </header>
</template>
