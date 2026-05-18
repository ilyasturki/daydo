<script lang="ts" setup>
import type { CreatePasswordData } from '~~/shared/types/database/user'
import { CreatePasswordSchema } from '~~/shared/utils/valibot/user-schema'
import Card from '~/components/card.vue'
import Anchor from '~/components/ui/anchor/anchor.vue'
import Form from '~/components/ui/form/form.vue'
import { useForm } from '~/composables/auth/use-form'
import { useFormSession } from '~/composables/auth/use-form-session'

definePageMeta({
    middleware: 'only-authenticated',
    layout: 'form',
})

useHead({ title: 'Reset Password' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<CreatePasswordData>(onSubmit)
const { shouldResetPassword } = useFormSession()

async function onSubmit(values: CreatePasswordData) {
    await formFetch(`/api/auth/create-password`, {
        method: 'POST',
        body: values,
    })

    shouldResetPassword.value = false
    await navigateTo(TASKS_ROUTE)
}
</script>

<template>
    <Card
        as="main"
        title="Reset Password"
        description="You have requested to reset your password. Please create a new one."
        intent="blur"
        class="w-full max-w-md"
    >
        <Form
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Reset Password"
            :loading="isLoading"
            @submit="handleSubmit"
        />
    </Card>

    <Anchor
        :href="TASKS_ROUTE"
        icon="skip"
        icon-position="end"
        class="mt-4 self-start"
    >
        Skip password change
    </Anchor>
</template>
