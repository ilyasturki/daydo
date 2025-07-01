<script setup lang="ts">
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
    <UiFormCard
        title="Forgot Password"
        subtitle="Enter your email to receive a password reset token"
    >
        <UiForm
            v-model:errors="errors"
            :schema="AuthSchema"
            submit-label="Send Verification Token"
            :initial-values="{ email: email }"
            :loading="isLoading"
            @update="onUpdateForm"
            @submit="handleSubmit"
        />
    </UiFormCard>

    <UiButton
        href="/auth/sign-in-password"
        intent="link"
        icon="tabler:arrow-back"
        icon-position="end"
    >
        Back to Sign In
    </UiButton>
</template>
