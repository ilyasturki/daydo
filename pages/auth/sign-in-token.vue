<script lang="ts" setup>
definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Verification' })

import { pick } from 'valibot'

const { email, shouldResetPassword } = useRequiredFormSession()
const { errors, handleSubmit, formFetch, resetErrors } =
    useForm<string>(onSubmit)
const { fetch: refresh } = useUserSession()

async function onSubmit(token: string) {
    if (email === undefined) {
        errors.value.global =
            'Cannot verify email. Issue with sending verification token'
        return
    }

    const { hasPassword } = await formFetch(`/api/auth/verify`, {
        method: 'POST',
        body: { token, email: email.value },
    })

    await refresh()

    logger.info('Email successfully verified', shouldResetPassword.value)

    if (shouldResetPassword.value === true) {
        shouldResetPassword.value = false
        await navigateTo('/auth/reset-password')
    } else if (hasPassword) {
        await navigateTo('/')
    } else {
        await navigateTo('/auth/sign-up-password')
    }
}

const errorMessage = computed(() => {
    return errors.value.global || errors.value.fields.token
})

const emailSchema = pick(VerificationSchema, ['email']).entries.email

const isTokenInvalid = computed(() => {
    return !!errorMessage.value
})
</script>

<template>
    <UiFormCard
        title="Email Verification"
        subtitle="Enter the verification code sent to your email address"
        class="pb-20"
    >
        <div class="flex w-full flex-col gap-4">
            <UiInputTextField
                v-if="email"
                :model-value="email"
                name="email"
                :schema-entry="emailSchema"
                class="w-full"
            />

            <div class="flex flex-col gap-3">
                <div>
                    <UiText
                        as-child
                        intent="muted"
                    >
                        <label for="token">Token</label>
                    </UiText>
                    <UiPinInput
                        id="token"
                        :aria-invalid="isTokenInvalid"
                        @update="resetErrors"
                        @complete="handleSubmit"
                    />
                </div>
                <UiText
                    v-if="errorMessage"
                    intent="error"
                >
                    <UiIcon name="alert" />
                    {{ errorMessage }}
                </UiText>
            </div>
        </div>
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
