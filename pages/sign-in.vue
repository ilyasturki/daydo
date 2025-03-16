<script setup lang="ts">
definePageMeta({
    layout: 'form',
})

const { errors, handleSubmit, handleApiError } = useForm<SignInData>(onSubmit)
const email = useRequiredFormEmail()
const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignInData) {
    await $fetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: values,
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    await refresh()

    logger.info('User successfully signed in')
    await navigateTo('/')
}
</script>

<template>
    <UiFormCard
        title="Sign In"
        subtitle="Use your password to Sign In"
    >
        <UiForm
            v-model:errors="errors"
            :schema="SignInSchemaClient"
            submit-label="Here we go !"
            :initial-values="{ email: email }"
            @submit="handleSubmit"
        />
    </UiFormCard>

    <UiButton
        link="/auth"
        variant="link"
        icon="tabler:arrow-back"
        icon-position="end"
        label="Change Email"
    />
</template>
