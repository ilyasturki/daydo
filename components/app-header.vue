<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()
</script>

<template>
    <header :class="cn('flex items-center justify-between', props.class)">
        <AppLogo />

        <UiButton
            :href="AUTH_URL"
            intent="secondary"
            size="sm"
            icon="account"
            icon-position="end"
        >
            Sign In
        </UiButton>
    </header>
</template>
