<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

useSeoMeta({
    title: 'Simple Task Management',
    ogTitle: 'DayDo - Simple Task Management',
    robots: 'index, follow',
})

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
        class="mx-auto flex max-w-xl flex-col gap-20 px-5 py-7 lg:max-w-4xl xl:max-w-5xl"
    >
        <div class="flex min-h-[calc(100vh-3.5rem)] flex-col gap-16">
            <AppHeader />

            <main class="flex grow flex-col gap-14 lg:flex-row">
                <div
                    class="flex flex-col justify-center gap-8 lg:basis-1/2 lg:gap-12"
                >
                    <h1 class="text-4xl leading-snug font-bold xl:text-5xl">
                        <VisualUiBoxReveal
                            :style="{
                                '--box-reveal-color': 'var(--foreground)',
                            }"
                        >
                            <span>Manage Your Day,</span><br />
                        </VisualUiBoxReveal>
                        <VisualUiBoxReveal
                            :duration="0.75"
                            :style="{
                                '--box-reveal-color':
                                    'var(--primary-foreground)',
                            }"
                        >
                            <span class="text-primary-foreground">
                                Plan Your Life
                            </span>
                        </VisualUiBoxReveal>
                    </h1>

                    <VisualUiBoxReveal
                        :duration="1"
                        :style="{
                            '--box-reveal-color': 'var(--foreground)',
                        }"
                    >
                        <p class="text-lg">
                            Track your progress day by day using a modern,
                            distraction-free interface designed for real
                            productivity. Focus on what matters today while
                            keeping tomorrow in sight.
                        </p>
                    </VisualUiBoxReveal>

                    <UiButton
                        :href="AUTH_URL"
                        intent="primary"
                        size="lg"
                        icon="start"
                        icon-position="end"
                        outer-class="self-center"
                    >
                        Get Started
                    </UiButton>
                </div>

                <div
                    class="relative flex min-h-130 w-full grow motion-blur-in-md motion-opacity-in-0 motion-translate-y-in-50 flex-col items-center self-center sm:w-md lg:basis-1/2"
                >
                    <div
                        class="absolute inset-0 -z-1 rounded-lg border-2 border-gray-900 bg-card/50 shadow-brutal shadow-gray-800 backdrop-blur-[2px] dark:border-gray-50 dark:shadow-gray-200"
                    />
                    <h2 class="mt-3 text-foreground/50">See DayDo in Action</h2>
                    <DayTaskView
                        v-model:date="currentDate"
                        :tasks="tasks"
                        :is-shrinked="true"
                        class="grow overflow-x-hidden overflow-y-scroll"
                        bg-class="bg-transparent backdrop-blur-3xl"
                        daytask-class="w-full p-1"
                        @add-task="addTask"
                        @remove-task="removeTask"
                        @update-task="updateTask"
                    />
                </div>
            </main>
        </div>

        <AppFooter class="shrink-0" />
    </div>
</template>
