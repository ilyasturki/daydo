<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()
</script>

<template>
    <header :class="cn('flex items-center justify-between', props.class)">
        <AppLogo />

        <AuthState v-slot="{ loggedIn }">
            <UiButton
                v-if="loggedIn"
                :href="TASKS_URL"
                intent="secondary"
                size="sm"
                icon="tasks"
                icon-position="end"
            >
                Go to Tasks
            </UiButton>
            <UiButton
                v-else
                :href="AUTH_URL"
                intent="secondary"
                size="sm"
                icon="account"
                icon-position="end"
            >
                Sign In
            </UiButton>
        </AuthState>
    </header>
</template>
