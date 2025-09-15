<script lang="ts" setup>
import { Label } from 'reka-ui'
import { useDateFormat, useNow } from '@vueuse/core'

import { DevOnly } from '#components'
import AppLogo from '~/components/app/app-logo.vue'
import ColorSchemeToggle from '~/components/color-scheme-toggle.vue'
import AlertDialog from '~/components/ui/alert-dialog.vue'
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'
import Button from '~/components/ui/button/button.vue'
import Separator from '~/components/ui/separator/separator.vue'
import { version } from '~/utils/app-info'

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

const now = useNow()
const currentDate = useDateFormat(now, 'YYYY-MM-DD')
const tasksUrl = computed(() => {
    return `${TASKS_URL}/${currentDate.value}`
})
</script>

<template>
    <div class="grid h-screen grid-rows-3 place-items-center">
        <div class="mb-10 self-end">
            <AppLogo class="scale-150" />
        </div>

        <main class="w-full space-y-6 self-start p-6 sm:w-sm">
            <header class="space-y-2 text-center">
                <h1 class="text-3xl font-semibold">Preferences</h1>
                <p
                    v-if="user"
                    class="text-foreground/60"
                >
                    {{ user.email }}
                </p>
            </header>

            <div class="space-y-3">
                <div class="flex items-center justify-between gap-2">
                    <Label class="font-semibold text-nowrap italic">
                        Color Scheme
                    </Label>
                    <ColorSchemeToggle />
                </div>

                <Separator
                    label="User"
                    class="data-[orientation=horizontal]:my-8"
                />

                <Button
                    class="w-full"
                    intent="destructive"
                    icon="sign-out"
                    @click="signOut"
                >
                    Sign Out
                </Button>

                <Button
                    class="w-full"
                    intent="destructive"
                    icon="account-delete"
                    @click="showRemoveAccountDialog = true"
                >
                    Remove Account
                </Button>

                <Separator class="data-[orientation=horizontal]:my-8" />

                <ButtonAnchor
                    class="w-full"
                    :href="tasksUrl"
                    icon="tasks"
                >
                    Go to Tasks
                </ButtonAnchor>

                <DevOnly>
                    <ButtonAnchor
                        class="w-full"
                        href="/ui/button"
                    >
                        UI Showcase
                    </ButtonAnchor>
                </DevOnly>
            </div>
        </main>
    </div>

    <AlertDialog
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
