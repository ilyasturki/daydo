<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { AuthState } from '#components'
import AppLogo from '~/components/app/app-logo.vue'
import Button from '~/components/ui/button/button.vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()
</script>

<template>
    <header :class="cn('flex items-center justify-between', props.class)">
        <AppLogo />

        <AuthState v-slot="{ loggedIn }">
            <Button
                v-if="loggedIn"
                :href="TASKS_URL"
                intent="secondary"
                size="sm"
                icon="tasks"
                icon-position="end"
            >
                Go to Tasks
            </Button>
            <Button
                v-else
                :href="AUTH_URL"
                intent="secondary"
                size="sm"
                icon="account"
                icon-position="end"
            >
                Sign In
            </Button>
        </AuthState>
    </header>
</template>
