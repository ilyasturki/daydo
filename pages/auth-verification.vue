<script lang="ts" setup>
definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})
import { pick } from 'valibot'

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
        body: { token, email: email.value },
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
                        variant="placeholder"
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
                    variant="error"
                >
                    <UiIcon name="line-md:alert-circle-loop" />
                    {{ errorMessage }}
                </UiText>
            </div>
        </div>
    </UiFormCard>

    <UiButton
        link="/auth"
        intent="link"
        icon="tabler:arrow-back"
        icon-position="end"
        label="Change Email"
    />
</template>
