<script setup lang="ts">
const props = defineProps<{ label: string }>()
</script>
<template>
    <div class="flex items-center gap-5">
        <slot />
        <UiText intent="muted">({{ props.label }})</UiText>
    </div>
</template>
