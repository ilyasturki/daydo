<script lang="ts" setup>
const props = defineProps<{
    title: string
    subtitle: string
}>()
</script>

<template>
    <main
        class="flex w-full flex-col gap-15 rounded-md border-2 bg-gray-200 p-5 shadow-brutal shadow-gray-800 sm:w-md dark:border-gray-400 dark:bg-gray-800 dark:shadow-gray-300"
    >
        <header class="space-y-2">
            <h1 class="text-3xl font-bold">{{ props.title }},</h1>
            <h2 class="font-semibold text-gray-500">{{ props.subtitle }}</h2>
        </header>

        <slot />
    </main>
</template>
