<script setup lang="ts">
import type { AuthData, SignInData } from '~~/shared/types/database/user'
import { logger } from '~~/shared/utils/logger'
import { SignInSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Form from '~/components/ui/form/form.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
import { useForm } from '~/composables/auth/use-form'
import { useRequiredFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Sign In' })

const { email } = await useRequiredFormSession()

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<SignInData>(onSubmit)
const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignInData) {
    await formFetch(`/api/auth/sign-in-password`, {
        method: 'POST',
        body: values,
    })

    await refresh()

    logger.info('User successfully signed in')
    await navigateTo(TASKS_URL)
}
function onUpdateForm(values: AuthData) {
    email.value = values.email
}
</script>

<template>
    <FormCard
        title="Sign In"
        subtitle="Use your password to Sign In"
    >
        <Form
            v-model:errors="errors"
            :schema="SignInSchema"
            submit-label="Here we go !"
            :initial-values="{ email }"
            :loading="isLoading"
            @update="(data) => onUpdateForm(data)"
            @submit="(data) => handleSubmit(data)"
        >
            <template #password-action>
                <NavLink
                    href="/auth/forgot-password"
                    class="h-auto min-h-auto"
                >
                    Forgot Password?
                </NavLink>
            </template>
        </Form>
    </FormCard>

    <NavLink
        href="/auth"
        icon="back"
        icon-position="end"
    >
        Change Email
    </NavLink>
</template>
