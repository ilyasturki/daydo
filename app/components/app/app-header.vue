<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ClassValue } from 'tailwind-variants/lite'

import { AuthState } from '#components'
import AppLogo from '~/components/app/app-logo.vue'
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'

const props = defineProps<{
    class?: ClassValue
}>()
</script>

<template>
    <header :class="cn('flex items-center justify-between', props.class)">
        <AppLogo />

        <AuthState v-slot="{ loggedIn }">
            <ButtonAnchor
                v-if="loggedIn"
                :href="TASKS_ROUTE"
                intent="secondary"
                size="sm"
                icon="tasks"
                icon-position="end"
            >
                Go to Tasks
            </ButtonAnchor>
            <ButtonAnchor
                v-else
                :href="AUTH_ROUTE"
                intent="secondary"
                size="sm"
                icon="account"
                icon-position="end"
            >
                Sign In
            </ButtonAnchor>
        </AuthState>
    </header>
</template>
