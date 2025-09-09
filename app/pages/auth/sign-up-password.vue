<script lang="ts" setup>
import type { CreatePasswordData } from '~~/shared/types/database/user'
import { logger } from '~~/shared/utils/logger'
import { CreatePasswordSchema } from '~~/shared/utils/valibot/user-schema'
import Button from '~/components/ui/button/button.vue'
import FormCard from '~/components/ui/form/form-card.vue'
import Form from '~/components/ui/form/form.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
import { useForm } from '~/composables/auth/use-form'
import { useRequiredUser } from '~/composables/auth/use-required-user'

definePageMeta({
    middleware: 'only-authenticated',
    layout: 'form',
})

const user = useRequiredUser()
if (user.value.hasPassword) {
    logger.warn('User already has a password. No need to create one.')
    await navigateTo(TASKS_URL)
}

useHead({ title: 'Create Password' })

const { errors, isLoading, handleSubmit, formFetch } =
    useForm<CreatePasswordData>(onSubmit)

async function onSubmit(values: CreatePasswordData) {
    await formFetch(`/api/auth/create-password`, {
        method: 'POST',
        body: values,
    })

    await navigateTo(TASKS_URL)
}
</script>

<template>
    <FormCard
        title="Create Password"
        subtitle="You don't have a password yet. Create one now so you can sign in faster."
    >
        <Form
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Create"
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
        Skip password creation
    </NavLink>
</template>
