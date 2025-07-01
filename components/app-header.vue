<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        isLogoLink?: boolean
    }>(),
    {
        isLogoLink: true,
    },
)
</script>

<template>
    <header class="flex items-center justify-between">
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
