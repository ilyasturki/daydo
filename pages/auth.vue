<script setup lang="ts">
definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Authentication' })

const { errors, handleSubmit, formFetch } = useForm<AuthData>(onSubmit)
const email = useFormEmail()

async function onSubmit(values: AuthData) {
    // <' '> because of https://github.com/nuxt/nuxt/issues/26171#issuecomment-2505999741
    const { canSignIn } = await formFetch(`/api/users/${<' '>values.email}`)

    if (canSignIn) {
        email.value = values.email
        await navigateTo('/sign-in')
        return
    }

    await formFetch('/api/auth/send-verification-token', {
        method: 'POST',
        body: values,
    })

    email.value = values.email
    await navigateTo('/auth-verification')
}

const { data, error, close } = useEventSource('/api/sse')
watch(data, (event) => {
    if (event) {
        logger.info(event)
    }
})
watch(error, () => {
    if (error.value) {
        logger.error('SSE Error', error.value)
    }
})
useEventListener('beforeunload', () => {
    logger.debug('Closing SSE connection')
    close()
})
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

    <Connection />
</template>
