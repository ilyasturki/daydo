<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

const currentDate = ref(Temporal.Now.plainDateISO())
const { tasks, addTask, removeTask, updateTask } = useTasksLocal()
</script>

<template>
    <div class="flex flex-col gap-8 bg-accent-50 px-5 py-7">
        <div class="flex h-[calc(100vh-3.5rem)] flex-col gap-8">
            <header class="flex items-center justify-between">
                <AppLogo />
                <UiButton
                    href="/auth"
                    intent="accent"
                    size="sm"
                    icon="account"
                    icon-position="end"
                >
                    Sign In
                </UiButton>
            </header>

            <main class="flex grow flex-col gap-8">
                <div>
                    <h1 class="text-4xl font-bold">
                        Manage Your Day,
                        <span class="text-secondary-500">Plan Your Life</span>
                    </h1>
                    <p class="mt-4 text-lg">
                        Your one-stop solution for managing your daily tasks
                        efficiently. DayDo is a google tasks like app that helps
                        you manage your tasks day by day.
                    </p>
                </div>

                <div class="flex justify-center">
                    <UiButton
                        href="/auth"
                        intent="secondary"
                        size="lg"
                        icon="line-md:chevron-right-circle"
                        icon-position="end"
                    >
                        Get Started
                    </UiButton>
                </div>

                <!-- class="scale-75" -->
                <div class="relative flex grow">
                    <div
                        class="absolute inset-0 rounded-lg border-2 border-accent-900/40 bg-accent-100 shadow-brutal shadow-accent-900/60"
                    />
                    <DayTaskView
                        v-model:date="currentDate"
                        :tasks="tasks"
                        class="relative grow scale-80 overflow-x-hidden overflow-y-scroll"
                        @add-task="addTask"
                        @remove-task="removeTask"
                        @update-task="updateTask"
                    />
                </div>
            </main>
        </div>

        <footer class="flex shrink-0 flex-col gap-4">
            <div
                class="flex flex-col items-center justify-between gap-8 md:flex-row"
            >
                <AppLogo />

                <!-- <ul class="flex items-center gap-8">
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
                </ul> -->
            </div>

            <UiSeparator />

            <div class="text-center text-sm text-gray-500 dark:text-gray-400">
                © 2024 DayDo. Built with modern technology for the modern
                world.
            </div>
        </footer>
    </div>
</template>
