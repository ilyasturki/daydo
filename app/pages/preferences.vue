<script lang="ts" setup>
import { Label } from 'reka-ui'
import { useDateFormat, useNow } from '@vueuse/core'

import { DevOnly } from '#components'
import Card from '~/components/card.vue'
import ColorSchemeToggle from '~/components/color-scheme-toggle.vue'
import AlertDialog from '~/components/ui/alert-dialog.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Button from '~/components/ui/button/button.vue'
import Separator from '~/components/ui/separator/separator.vue'

definePageMeta({
    layout: 'form',
    middleware: 'only-authenticated',
})

const { user, fetch: refresh, clear } = useUserSession()

useHead({
    title: `Preferences`,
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
    <Card
        as="main"
        title="Preferences"
        :description="user?.email"
        intent="blur"
        class="w-full max-w-md"
    >
        <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
                <Label
                    for="color-scheme"
                    class="font-semibold text-nowrap italic"
                >
                    Color Scheme
                </Label>
                <ColorSchemeToggle
                    id="color-scheme"
                    intent="primary"
                />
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
        </div>
    </Card>

    <div class="mt-4 flex flex-col self-start">
        <Anchor
            :href="tasksUrl"
            icon="tasks"
        >
            Go to Tasks
        </Anchor>
        <DevOnly>
            <Anchor href="/ui/button"> UI Showcase </Anchor>
        </DevOnly>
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
</template>
