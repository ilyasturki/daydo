<script setup lang="ts">
definePageMeta({
    layout: 'form',
})

const { errors, handleSubmit, handleApiError } = useForm<SignInData>(onSubmit)
const userId = useFormUserId()
const email = useFormEmail()

const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignInData) {
    if (userId.value === undefined) {
        errors.value.global = 'No user to sign in'
        return
    }

    await $fetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: {
            id: userId.value,
            password: values.password,
        },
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
