<script setup lang="ts">
definePageMeta({
    layout: 'form',
})
const { errors, handleSubmit, handleApiError } = useForm<AuthData>(onSubmit)
const userId = useFormUserId()
const email = useFormEmail()

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { user } = await $fetch(`/api/users/${<' '>values.email}`, {
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    if (user && user.isEmailVerified && !!user.hashedPassword) {
        userId.value = user.id
        email.value = user.email
        await navigateTo('/sign-in')
        return
    }

    const result = await $fetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    userId.value = result.userId
    await navigateTo('/auth-verification')
}
</script>

<template>
    <UiFormCard
        title="Welcome"
        subtitle="Enter your email"
    >
        <UiForm
            :schema="AuthSchema"
            submit-label="Continue"
            :errors="errors"
            @submit="handleSubmit"
        />
        <!-- :initial-values="{ email: 'yassoilyas0@gmail.com' }" -->
    </UiFormCard>
</template>
