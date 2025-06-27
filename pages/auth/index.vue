<script setup lang="ts">
definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Authentication' })

const { errors, handleSubmit, formFetch } = useForm<AuthData>(onSubmit)
const { email } = useFormSession()

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { canSignIn } = await formFetch(`/api/users/${<' '>values.email}`)

    if (canSignIn) {
        email.value = values.email
        await navigateTo('/auth/sign-in-password')
        return
    }

    await formFetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })

    email.value = values.email
    await navigateTo('/auth/sign-in-token')
}
function onUpdateForm(values: AuthData) {
    email.value = values.email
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
            @update="onUpdateForm"
            @submit="handleSubmit"
        >
            <template #hidden>
                <input
                    type="password"
                    autocomplete="current-password"
                />
            </template>
        </UiForm>
    </UiFormCard>
</template>
