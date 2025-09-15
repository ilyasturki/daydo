<script setup lang="ts">
import type { AuthData } from '~~/shared/types/database/user'
import { AuthSchema } from '~~/shared/utils/valibot/user-schema'
import Card from '~/components/card.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Form from '~/components/ui/form/form.vue'
import { useForm } from '~/composables/auth/use-form'
import { useFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Forgot Password' })

const { email, shouldResetPassword } = useFormSession()
const { errors, isLoading, handleSubmit, formFetch } =
    useForm<AuthData>(onSubmit)

async function onSubmit(values: AuthData) {
    await formFetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })

    email.value = values.email
    shouldResetPassword.value = true
    await navigateTo('/auth/sign-in-token')
}

function onUpdateForm(values: AuthData) {
    email.value = values.email
}
</script>

<template>
    <Card
        as="main"
        title="Forgot Password,"
        description="Enter your email to receive a password reset token"
        intent="blur"
        class="w-full max-w-md"
    >
        <Form
            v-model:errors="errors"
            :schema="AuthSchema"
            submit-label="Send Verification Token"
            :initial-values="{ email }"
            :loading="isLoading"
            @update="onUpdateForm"
            @submit="handleSubmit"
        />
    </Card>

    <Anchor
        href="/auth/sign-in-password"
        icon="undo"
        icon-position="end"
        class="mt-4 self-start"
    >
        Back to Sign In
    </Anchor>
</template>
