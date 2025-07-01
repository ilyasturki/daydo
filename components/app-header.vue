<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = withDefaults(
    defineProps<{
        isLogoLink?: boolean
        class?: HTMLAttributes['class']
    }>(),
    {
        isLogoLink: true,
    },
)
</script>

<template>
    <header :class="cn('flex items-center justify-between', props.class)">
        <AppLinkLogo v-if="props.isLogoLink" />
        <AppLogo v-else />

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
