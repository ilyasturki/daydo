<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

definePageMeta({
    middleware: 'only-authenticated',
})

const { user, fetch: refresh, clear } = useUserSession()

useHead({
    title: `User Preferences`,
})

async function signOut() {
    await $fetch('/api/auth/sign-out', {
        method: 'POST',
    })
    await clear()
    await refresh()

    logger.info('User successfully signed out')
    await navigateTo('/auth')
}

const currentDate = Temporal.Now.plainDateISO()
const tasksUrl = `/tasks/${currentDate.toString()}`
</script>

<template>
    <div class="flex min-h-screen items-center justify-center p-6">
        <div class="w-full max-w-md space-y-6">
            <div class="space-y-2 text-center">
                <h1 class="text-3xl font-semibold">Preferences</h1>
                <p class="text-gray-600">{{ user?.email }}</p>
            </div>

            <div class="space-y-4">
                <UiButton
                    class="w-full"
                    :href="tasksUrl"
                    icon="check-list"
                >
                    Go to Tasks
                </UiButton>

                <UiButton
                    class="w-full"
                    intent="destructive"
                    @click="signOut"
                >
                    Sign Out
                </UiButton>
            </div>
        </div>
    </div>
</template>
