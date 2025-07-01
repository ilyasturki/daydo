<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()

const route = useRoute()
const isHomePage = computed(() => route.path === HOME_URL)
</script>

<template>
    <header :class="cn('flex items-center justify-between', props.class)">
        <AppLogo v-if="isHomePage" />
        <AppLinkLogo v-else />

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
