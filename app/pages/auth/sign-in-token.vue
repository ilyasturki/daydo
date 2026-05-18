<script lang="ts" setup>
import { pick } from 'valibot'

import { VerificationSchema } from '~~/shared/utils/valibot/user-schema'
import Card from '~/components/card.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Icon from '~/components/ui/icon.vue'
import InputField from '~/components/ui/input/input-field.vue'
import PinInput from '~/components/ui/pin-input.vue'
import Text from '~/components/ui/text/text.vue'
import { useForm } from '~/composables/auth/use-form'
import { useRequiredFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Verification' })

const { email, shouldResetPassword } = await useRequiredFormSession()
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

    if (shouldResetPassword.value === true) {
        shouldResetPassword.value = false
        await navigateTo('/auth/reset-password')
    } else if (hasPassword) {
        await navigateTo(TASKS_ROUTE)
    } else {
        await navigateTo('/auth/sign-up-password')
    }
}

const errorMessage = computed(() => {
    return errors.value.global || errors.value.fields.token
})

const emailSchema = pick(VerificationSchema, ['email']).entries.email

const isTokenInvalid = computed(() => {
    return Boolean(errorMessage.value)
})
</script>

<template>
    <Card
        as="main"
        title="Email Verification,"
        description="Enter the verification code sent to your email address"
        intent="blur"
        class="w-full max-w-md pb-20"
    >
        <div class="flex w-full flex-col gap-4">
            <InputField
                v-if="email"
                :model-value="email"
                name="email"
                :schema-entry="emailSchema"
                class="w-full"
            />

            <div class="flex flex-col gap-3">
                <div>
                    <Text
                        :as-child="true"
                        intent="muted"
                    >
                        <label for="token">Token</label>
                    </Text>
                    <PinInput
                        id="token"
                        :aria-invalid="isTokenInvalid"
                        @update="resetErrors"
                        @complete="handleSubmit"
                    />
                </div>
                <Text
                    v-if="errorMessage"
                    intent="error"
                >
                    <Icon name="alert" />
                    {{ errorMessage }}
                </Text>
            </div>
        </div>
    </Card>

    <Anchor
        href="/auth"
        icon="line-md:arrow-small-left"
        icon-position="end"
        class="mt-4 self-start"
    >
        Change Email
    </Anchor>
</template>
