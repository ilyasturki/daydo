<script setup lang="ts">
import type { SignInData } from '~~/shared/types/database/user'
import { logger } from '~~/shared/utils/logger'
import { SignInSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Form from '~/components/ui/form/form.vue'
import { useForm } from '~/composables/auth/use-form'
import { useRequiredFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

const { email } = await useRequiredFormSession()

useHead({ title: 'Sign In' })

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
            @submit="(data) => handleSubmit(data)"
        >
            <template #extra-submit>
                <Button
                    href="/auth/forgot-password"
                    intent="link"
                >
                    Forgot Password?
                </Button>
            </template>
        </Form>
    </FormCard>

    <Button
        href="/auth"
        intent="link"
        icon="tabler:arrow-back"
        icon-position="end"
    >
        Change Email
    </Button>
</template>
