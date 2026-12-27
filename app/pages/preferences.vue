<script lang="ts" setup>
import { Label } from 'reka-ui'
import { useDateFormat, useNow } from '@vueuse/core'

import type { ChangePasswordData } from '~~/shared/types/database/user'
import { DevOnly } from '#components'
import { ChangePasswordSchema } from '~~/shared/utils/valibot/user-schema'
import OAuthButtons from '~/components/auth/oauth-buttons.vue'
import Card from '~/components/card.vue'
import ColorSchemeToggle from '~/components/color-scheme-toggle.vue'
import AlertDialog from '~/components/ui/alert-dialog.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Button from '~/components/ui/button/button.vue'
import Form from '~/components/ui/form/form.vue'
import LabeledSeparator from '~/components/ui/separator/labeled-separator.vue'
import { useToast } from '~/components/ui/toast/use-toast'
import { useForm } from '~/composables/auth/use-form'

definePageMeta({
    layout: 'form',
    middleware: 'only-authenticated',
})

const { user, fetch: refresh, clear } = useUserSession()
const { toastInfo } = useToast()

useHead({
    title: `Preferences`,
})

async function signOut() {
    await clear()
    await refresh()
    await navigateTo(AUTH_ROUTE)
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
    await navigateTo(AUTH_ROUTE)
}

const hasPassword = computed(() => user.value?.hasPassword ?? false)
const passwordFormKey = ref(0)
const { errors, isLoading, handleSubmit, formFetch } =
    useForm<ChangePasswordData>(onPasswordSubmit)

async function onPasswordSubmit(values: ChangePasswordData) {
    await formFetch('/api/auth/set-password', {
        method: 'POST',
        body: values,
    })

    await refresh()
    // Remount the form so the inputs are cleared after a successful submit.
    passwordFormKey.value += 1
    toastInfo({
        title: 'Password changed',
        description: 'You can now sign in with your email and password.',
        icon: 'check',
    })
}

const now = useNow()
const currentDate = useDateFormat(now, 'YYYY-MM-DD')
const tasksUrl = computed(() => {
    return `${TASKS_ROUTE}/${currentDate.value}`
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

            <LabeledSeparator class="my-8"> Password </LabeledSeparator>

            <p class="text-sm text-muted-foreground">
                {{
                    hasPassword ?
                        'Update the password you use to sign in with your email.'
                    :   'To set a password, first sign in again with Google or GitHub.'
                }}
            </p>

            <Form
                v-if="hasPassword"
                :key="passwordFormKey"
                v-model:errors="errors"
                :schema="ChangePasswordSchema"
                submit-label="Change Password"
                :loading="isLoading"
                @submit="handleSubmit"
            />
            <OAuthButtons v-else />

            <LabeledSeparator class="my-8"> User </LabeledSeparator>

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
