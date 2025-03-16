<script lang="ts" setup>
definePageMeta({
    layout: 'form',
})

const email = useRequiredFormEmail()
const { errors, handleSubmit, formFetch, resetErrors } =
    useForm<string>(onSubmit)
const { fetch: refresh } = useUserSession()

async function onSubmit(token: string) {
    if (email === undefined) {
        errors.value.global =
            'Cannot verify email. Issue with sending verification token'
        return
    }

    const { hasPassword } = await formFetch(`/api/users/verify`, {
        method: 'POST',
        body: { token, email: email },
    })

    await refresh()

    if (hasPassword) {
        await navigateTo('/')
    } else {
        await navigateTo('/create-password')
    }
}

const errorMessage = computed(() => {
    return errors.value.global || errors.value.fields.token
})
</script>

<template>
    <UiFormCard
        title="Email Verification"
        subtitle="Enter the verification code sent to your email address"
    >
    
        <UiPinInput
            @update="resetErrors"
            @complete="handleSubmit"
        />
        <UiText
            v-if="errorMessage"
            variant="error"
        >
            <Icon name="line-md:alert-circle-loop" />
            {{ errorMessage }}
        </UiText>
    </UiFormCard>

    <UiButton
        link="/auth"
        variant="link"
        icon="tabler:arrow-back"
        icon-position="end"
        label="Change Email"
    />
</template>
