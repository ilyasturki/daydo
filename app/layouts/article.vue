<script setup lang="ts">
import AppFooter from '~/components/app/app-footer.vue'
import AppHeader from '~/components/app/app-header.vue'

defineSlots<{ default: () => void }>()
</script>

<template>
    <div
        class="mx-auto flex min-h-screen max-w-xl flex-col gap-15 px-5 py-7 lg:max-w-4xl xl:max-w-5xl"
    >
        <AppHeader />
        <main class="flex-1">
            <article class="prose dark:prose-invert">
                <slot />
            </article>
        </main>
        <AppFooter />
    </div>
</template>
