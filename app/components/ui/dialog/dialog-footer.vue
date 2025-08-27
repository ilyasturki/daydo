<script setup lang="ts">
const props = defineProps<{
    closeButtonLabel: string
}>()

const isVisible = computed(() => {
    return props.closeButtonLabel
})
</script>
<template>
    <footer
        v-if="isVisible"
        class="flex justify-end"
    >
        <UiDialogClose v-if="props.closeButtonLabel">
            {{ props.closeButtonLabel }}
        </UiDialogClose>
    </footer>
</template>
