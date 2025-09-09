<script lang="ts" setup>
import type { CreatePasswordData } from '~~/shared/types/database/user'
import { CreatePasswordSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Form from '~/components/ui/form/form.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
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
    await navigateTo(TASKS_URL)
}
</script>

<template>
    <FormCard
        title="Reset Password"
        subtitle="You have requested to reset your password. Please create a new one."
    >
        <Form
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Reset Password"
            :loading="isLoading"
            @submit="(data) => handleSubmit(data)"
        />
    </FormCard>

    <NavLink
        :href="TASKS_URL"
        icon="skip"
        icon-position="end"
        inner-class="font-medium"
    >
        Skip password change
    </NavLink>
</template>
