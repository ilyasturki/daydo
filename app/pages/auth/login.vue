<script setup lang="ts">
import type { SignInData } from '~~/shared/types/database/user'
import { logger } from '~~/shared/utils/logger'
import { SignInSchema } from '~~/shared/utils/valibot/user-schema'
import Card from '~/components/card.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Form from '~/components/ui/form/form.vue'
import { useForm } from '~/composables/auth/use-form'

definePageMeta({
    layout: 'form',
    middleware: 'exclude-authenticated',
})

useHead({ title: 'Sign In' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<SignInData>(onSubmit)
const { fetch: refresh } = useUserSession()

async function onSubmit(values: SignInData) {
    await formFetch('/api/auth/sign-in-password', {
        method: 'POST',
        body: values,
    })

    await refresh()

    logger.info('User successfully signed in')
    await navigateTo(TASKS_ROUTE)
}
</script>

<template>
    <Card
        as="main"
        title="Sign In"
        description="Sign in with your email and password"
        intent="blur"
        class="w-full max-w-md"
    >
        <Form
            v-model:errors="errors"
            :schema="SignInSchema"
            submit-label="Sign In"
            :loading="isLoading"
            @submit="handleSubmit"
        >
            <template #password-action>
                <Anchor
                    href="/auth/forgot-password"
                    class="h-auto min-h-auto"
                >
                    Forgot Password?
                </Anchor>
            </template>
        </Form>
    </Card>

    <Anchor
        href="/auth"
        icon="undo"
        icon-position="end"
        class="mt-4 self-start"
    >
        Back
    </Anchor>
</template>
