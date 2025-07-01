<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()
</script>

<template>
    <UiButton
        :href="HOME_URL"
        intent="ghost"
        :class="props.class"
    >
        <AppLogo />
    </UiButton>
</template>
