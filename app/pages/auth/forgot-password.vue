<script setup lang="ts">
import type { AuthData } from '~~/shared/types/database/user'
import { AuthSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Form from '~/components/ui/form/form.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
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
    <FormCard
        title="Forgot Password"
        subtitle="Enter your email to receive a password reset token"
    >
        <Form
            v-model:errors="errors"
            :schema="AuthSchema"
            submit-label="Send Verification Token"
            :initial-values="{ email }"
            :loading="isLoading"
            @update="(data) => onUpdateForm(data)"
            @submit="(data) => handleSubmit(data)"
        />
    </FormCard>

    <NavLink
        href="/auth/sign-in-password"
        icon="back"
        icon-position="end"
    >
        Back to Sign In
    </NavLink>
</template>
