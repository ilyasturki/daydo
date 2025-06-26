<script setup lang="ts">
definePageMeta({
    middleware: 'exclude-authenticated',
})
</script>

<template>
    <header>
        <div class="mx-auto flex max-w-6xl items-center justify-between">
            <HomeButton />

            <div>
                <UiButton
                    href="/auth"
                    size="sm"
                    intent="link"
                >
                    Sign In
                </UiButton>
            </div>
        </div>
    </header>

    <main class="mx-auto flex max-w-6xl">
        <div>
            <h1 class="text-4xl font-bold">
                Welcome to Day<span class="text-accent-400">Do</span>
            </h1>
            <p class="mt-4 text-lg">
                Your one-stop solution for managing your daily tasks
                efficiently.
            </p>
        </div>
    </main>

    <footer class="mx-auto flex max-w-6xl flex-col gap-6">
        <div
            class="flex flex-col items-center justify-between gap-8 md:flex-row"
        >
            <HomeButton />

            <ul class="flex items-center gap-8">
                <li>
                    <UiButton
                        href="#"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Privacy
                    </UiButton>
                </li>
                <li>
                    <UiButton
                        href="#"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Terms
                    </UiButton>
                </li>
                <li>
                    <UiButton
                        href="#"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Support
                    </UiButton>
                </li>
            </ul>
        </div>

        <UiSeparator class="my-10" />

        <div class="text-center text-sm text-gray-500 dark:text-gray-400">
            © 2024 DayDo. Built with modern technology for the modern world.
        </div>
    </footer>
</template>
