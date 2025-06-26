<script setup lang="ts">
definePageMeta({
    middleware: 'exclude-authenticated',
})
</script>

<template>
    <!-- Footer -->
    <footer class="border-t border-gray-200 px-6 py-12 dark:border-gray-700">
        <div class="mx-auto max-w-6xl">
            <div
                class="flex flex-col items-center justify-between gap-8 md:flex-row"
            >
                <div class="flex items-center gap-3">
                    <UiCheckbox
                        :model-value="true"
                        name="title"
                        intent="outline-accent"
                        size="xs"
                    />
                    <div
                        class="text-xl font-bold text-accent-950 dark:text-accent-50"
                    >
                        Day<span class="text-accent-400">Do</span>
                    </div>
                </div>

                <div
                    class="flex items-center gap-8 text-sm text-gray-600 dark:text-gray-400"
                >
                    <a
                        href="#"
                        class="transition-colors hover:text-gray-900 dark:hover:text-gray-100"
                        >Privacy</a
                    >
                    <a
                        href="#"
                        class="transition-colors hover:text-gray-900 dark:hover:text-gray-100"
                        >Terms</a
                    >
                    <a
                        href="#"
                        class="transition-colors hover:text-gray-900 dark:hover:text-gray-100"
                        >Support</a
                    >
                </div>
            </div>

            <div
                class="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400"
            >
                © 2024 DayDo. Built with modern technology for the modern
                world.
            </div>
        </div>
    </footer>
</template>
