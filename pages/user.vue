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

    await navigateTo('/auth')
}

async function removeAccount() {
    await $fetch('/api/users', {
        method: 'DELETE',
    })
    await clear()
    await refresh()

    await navigateTo('/auth')
}

const currentDate = Temporal.Now.plainDateISO()
const tasksUrl = `/tasks/${currentDate.toString()}`

import { version } from '@/package.json'
</script>

<template>
    <div class="grid h-screen grid-rows-3 place-items-center">
        <div class="mb-10 self-end">
            <img
                src="/favicon.svg"
                alt="ToDoo Logo"
                class="size-16"
            />
        </div>

        <main class="w-full space-y-6 self-start p-6 sm:w-sm">
            <header class="space-y-2 text-center">
                <h1 class="text-3xl font-semibold">Preferences</h1>
                <p class="text-gray-600">{{ user?.email }}</p>
            </header>

            <div class="space-y-3">
                <UiButton
                    class="w-full"
                    intent="destructive"
                    icon="sign-out"
                    @click="signOut"
                >
                    Sign Out
                </UiButton>

                <UiButton
                    class="w-full"
                    intent="destructive"
                    icon="account-delete"
                    @click="removeAccount"
                >
                    Remove Account
                </UiButton>

                <UiButton
                    class="w-full"
                    :href="tasksUrl"
                    icon="check-list"
                >
                    Go to Tasks
                </UiButton>
            </div>
        </main>
    </div>

    <p class="fixed bottom-1.5 left-1.5 text-xs text-gray-500">
        v{{ version }}
    </p>
</template>
