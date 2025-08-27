<script setup lang="ts">
definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

const { email } = useRequiredFormSession()

useHead({ title: 'Sign In' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<SignInData>(onSubmit)
const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignInData) {
    await formFetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: values,
    })

    await refresh()

    logger.info('User successfully signed in')
    await navigateTo(TASKS_URL)
}
</script>

<template>
    <UiFormCard
        title="Sign In"
        subtitle="Use your password to Sign In"
    >
        <UiForm
            v-model:errors="errors"
            :schema="SignInSchema"
            submit-label="Here we go !"
            :initial-values="{ email: email }"
            :loading="isLoading"
            @submit="handleSubmit"
        >
            <template #extra-submit>
                <UiButton
                    href="/auth/forgot-password"
                    intent="link"
                >
                    Forgot Password?
                </UiButton>
            </template>
        </UiForm>
    </UiFormCard>

    <UiButton
        href="/auth"
        intent="link"
        icon="tabler:arrow-back"
        icon-position="end"
    >
        Change Email
    </UiButton>
</template>
