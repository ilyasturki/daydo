<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
})

const { user, fetch: refresh, clear } = useUserSession()

useHead({
    title: `User Preferences`,
})

async function signOut() {
    await clear()
    await refresh()
    await navigateTo(AUTH_URL)
}

const showRemoveAccountDialog = ref(false)

function handleRemoveAccountConfirm() {
    removeAccount()
    showRemoveAccountDialog.value = false
}

function handleRemoveAccountCancel() {
    showRemoveAccountDialog.value = false
}

async function removeAccount() {
    await $fetch('/api/users', {
        method: 'DELETE',
    })
    await refresh()
    await navigateTo(AUTH_URL)
}

import { Temporal } from 'temporal-polyfill'
const currentDate = Temporal.Now.plainDateISO()
const tasksUrl = `/tasks/${currentDate.toString()}`

import { version } from '@/package.json'
</script>

<template>
    <div class="grid h-screen grid-rows-3 place-items-center">
        <div class="mb-10 self-end">
            <UiButton
                href="/"
                intent="ghost"
                outer-class="scale-150"
            >
                <AppLogo />
            </UiButton>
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
                    @click="showRemoveAccountDialog = true"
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

    <UiAlertDialog
        v-model:open="showRemoveAccountDialog"
        title="Remove Account ?"
        description="Are you sure you want to permanently remove your account? This action cannot be undone and all your data will be lost."
        confirm-text="Remove Account"
        cancel-text="Cancel"
        @confirm="handleRemoveAccountConfirm"
        @cancel="handleRemoveAccountCancel"
    />

    <p class="fixed bottom-1.5 left-1.5 text-xs text-gray-500">
        v{{ version }}
    </p>
</template>
