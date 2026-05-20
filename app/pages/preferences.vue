<script lang="ts" setup>
import { Label } from 'reka-ui'
import { useDateFormat, useNow } from '@vueuse/core'

import type {
    ChangePasswordData,
    CreatePasswordData,
} from '~~/shared/types/database/user'
import { DevOnly } from '#components'
import {
    ChangePasswordSchema,
    CreatePasswordSchema,
} from '~~/shared/utils/valibot/user-schema'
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

// Password management — set one for the first time, or change an existing one.
const hasPassword = computed(() => user.value?.hasPassword ?? false)
const passwordSchema = computed(() =>
    hasPassword.value ? ChangePasswordSchema : CreatePasswordSchema,
)
const passwordFormKey = ref(0)
const { errors, isLoading, handleSubmit, formFetch } = useForm<
    CreatePasswordData | ChangePasswordData
>(onPasswordSubmit)

async function onPasswordSubmit(
    values: CreatePasswordData | ChangePasswordData,
) {
    const wasChange = hasPassword.value

    await formFetch('/api/auth/set-password', {
        method: 'POST',
        body: values,
    })

    await refresh()
    // Remount the form so the inputs are cleared after a successful submit.
    passwordFormKey.value += 1
    toastInfo({
        title: wasChange ? 'Password changed' : 'Password set',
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
                    :   'Set a password to sign in with your email, alongside Google and GitHub.'
                }}
            </p>

            <Form
                :key="passwordFormKey"
                v-model:errors="errors"
                :schema="passwordSchema"
                :submit-label="hasPassword ? 'Change Password' : 'Set Password'"
                :loading="isLoading"
                @submit="handleSubmit"
            />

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
