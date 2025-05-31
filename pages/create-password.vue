<script lang="ts" setup>
definePageMeta({
    middleware: 'only-authenticated',
    layout: 'form',
})

const user = useRequiredUser()
if (user.value.hasPassword) {
    logger.warn('User already has a password. Ne need to create one.')
    await navigateTo('/')
}

useHead({ title: 'Create Password' })

const { errors, handleSubmit, formFetch } =
    useForm<CreatePasswordData>(onSubmit)

async function onSubmit(values: CreatePasswordData) {
    await formFetch(`/api/auth/create-password`, {
        method: 'POST',
        body: values,
    })

    await navigateTo('/')
}
</script>

<template>
    <UiFormCard
        title="Create Password"
        subtitle="You don't have a password yet. Create one now so you can sign in faster."
    >
        <UiForm
            v-model:errors="errors"
            :schema="CreatePasswordSchema"
            submit-label="Create"
            @submit="handleSubmit"
        />
    </UiFormCard>

    <UiButton
        href="/"
        intent="link"
        icon="line-md:chevron-small-triple-right"
        icon-position="end"
        inner-class="font-medium"
    >
        Skip password creation
    </UiButton>
</template>
