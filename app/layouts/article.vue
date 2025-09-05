<script setup lang="ts">
import AppFooter from '~/components/app-footer.vue'
import AppHeader from '~/components/app-header.vue'

defineSlots<{ default: void }>()
</script>

<template>
    <div
        class="gap-15 mx-auto flex min-h-screen max-w-xl flex-col px-5 py-7 lg:max-w-4xl xl:max-w-5xl"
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
