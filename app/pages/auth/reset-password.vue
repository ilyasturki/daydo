<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
    layout: 'form',
})

useHead({ title: 'Reset Password' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<CreatePasswordData>(onSubmit)
const { shouldResetPassword } = useFormSession()

async function onSubmit(values: CreatePasswordData) {
    await formFetch(`/api/auth/create-password`, {
        method: 'POST',
        body: values,
    })

    shouldResetPassword.value = false
    await navigateTo(TASKS_URL)
}
</script>

<template>
    <UiFormCard
        title="Reset Password"
        subtitle="You have requested to reset your password. Please create a new one."
    >
        <UiForm
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Reset Password"
            :loading="isLoading"
            @submit="handleSubmit"
        />
    </UiFormCard>

    <UiButton
        :href="TASKS_URL"
        intent="link"
        icon="skip"
        icon-position="end"
        inner-class="font-medium"
    >
        Skip password change
    </UiButton>
</template>
