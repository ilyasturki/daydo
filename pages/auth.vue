<script setup lang="ts">
definePageMeta({
    layout: 'form',
})
const { errors, handleSubmit, formFetch } = useForm<AuthData>(onSubmit)
const userId = useFormUserId()
const email = useFormEmail()

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { user } = await formFetch(`/api/users/${<' '>values.email}`)

    if (user && user.isEmailVerified && !!user.hashedPassword) {
        userId.value = user.id
        email.value = user.email
        await navigateTo('/sign-in')
        return
    }

    const result = await formFetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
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
