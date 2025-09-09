<script lang="ts" setup>
import { pick } from 'valibot'

import { VerificationSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Icon from '~/components/ui/icon.vue'
import InputField from '~/components/ui/input/input-field.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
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
        await navigateTo(TASKS_URL)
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
    <FormCard
        title="Email Verification"
        subtitle="Enter the verification code sent to your email address"
        class="pb-20"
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
                        @update="() => resetErrors()"
                        @complete="(data) => handleSubmit(data)"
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
    </FormCard>

    <NavLink
        href="/auth"
        icon="tabler:arrow-back"
        icon-position="end"
    >
        Change Email
    </NavLink>
</template>
