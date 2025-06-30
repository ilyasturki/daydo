<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

const currentDate = ref(Temporal.Now.plainDateISO())
const { tasks, addTask, removeTask, updateTask } = useTasksLocal()
</script>

<template>
    <VisualUiBackgroundPattern
        speed="slow"
        animation-direction="top-right"
        class="absolute inset-0 -z-10"
    />
    <div
        class="mx-auto flex max-w-lg flex-col gap-20 px-5 py-7 md:max-w-2xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl"
    >
        <div class="flex min-h-[calc(100vh-3.5rem)] flex-col gap-16">
            <header class="flex items-center justify-between">
                <AppLogo />
                <UiButton
                    :href="AUTH_URL"
                    intent="secondary"
                    size="sm"
                    icon="account"
                    icon-position="end"
                >
                    Sign In
                </UiButton>
            </header>

            <main class="flex grow flex-col gap-14 lg:flex-row">
                <div
                    class="flex flex-col justify-center gap-8 lg:basis-1/2 lg:gap-12"
                >
                    <h1 class="text-4xl leading-snug font-bold">
                        Manage Your Day,<br />
                        <span class="text-primary-foreground">
                            Plan Your Life
                        </span>
                    </h1>

                    <p class="text-lg">
                        Your one-stop solution for managing your daily tasks
                        efficiently. DayDo is a google tasks like app that helps
                        you manage your tasks day by day.
                    </p>

                    <UiButton
                        :href="AUTH_URL"
                        intent="primary"
                        size="lg"
                        icon="line-md:chevron-right-circle"
                        icon-position="end"
                        outer-class="self-center"
                    >
                        Get Started
                    </UiButton>
                </div>

                <div
                    class="relative flex min-h-130 w-full grow flex-col items-center self-center sm:w-md lg:basis-1/2"
                >
                    <div
                        class="absolute inset-0 -z-1 rounded-lg border-2 border-gray-900 bg-card/50 shadow-brutal shadow-gray-800 backdrop-blur-[2px] dark:border-gray-50 dark:shadow-gray-200"
                    />
                    <h2 class="mt-3 text-foreground/50">See DayDo in Action</h2>
                    <DayTaskView
                        v-model:date="currentDate"
                        :tasks="tasks"
                        class="grow scale-80 overflow-x-hidden overflow-y-scroll"
                        daytask-class="w-full p-1"
                        @add-task="addTask"
                        @remove-task="removeTask"
                        @update-task="updateTask"
                    />
                </div>
            </main>
        </div>

        <footer class="flex shrink-0 flex-col gap-4">
            <div
                class="flex flex-col items-center justify-center gap-8 md:flex-row"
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
