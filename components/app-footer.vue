<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()
</script>

<template>
    <footer :class="cn('flex flex-col gap-4', props.class)">
        <div
            class="flex flex-col items-center justify-center gap-8 md:flex-row"
        >
            <AppLogo />

            <ul class="flex items-center gap-8">
                <li>
                    <UiButton
                        href="/privacy-policy"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Privacy
                    </UiButton>
                </li>
                <li>
                    <UiButton
                        href="/terms-of-service"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Terms
                    </UiButton>
                </li>
                <li>
                    <UiButton
                        href="/support"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Support
                    </UiButton>
                </li>
            </ul>
        </div>

        <UiSeparator />

        <div class="text-center text-sm text-gray-500 dark:text-gray-400">
            © 2024 DayDo. Built with modern technology for the modern world.
        </div>
    </footer>
</template>
