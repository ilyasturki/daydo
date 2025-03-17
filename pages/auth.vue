<script setup lang="ts">
definePageMeta({
    layout: 'form',
    middleware: 'no-auth',
})
const { errors, handleSubmit, formFetch } = useForm<AuthData>(onSubmit)
const email = useFormEmail()

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { user } = await formFetch(`/api/users/${<' '>values.email}`)

    if (user && user.isEmailVerified && !!user.hashedPassword) {
        email.value = user.email
        await navigateTo('/sign-in')
        return
    }

    const result = await formFetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })

    email.value = result.email
    await navigateTo('/auth-verification')
}
</script>

<template>
    <UiFormCard
        title="Welcome"
        subtitle="Enter your email"
    >
        <UiForm
            v-model:errors="errors"
            :schema="AuthSchema"
            submit-label="Continue"
            :initial-values="{ email: email }"
            @submit="handleSubmit"
        />
    </UiFormCard>
</template>
