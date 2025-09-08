<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

import AppLogo from '~/components/app/app-logo.vue'
import Button from '~/components/ui/button/button.vue'
import Separator from '~/components/ui/separator/separator.vue'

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
                    <Button
                        href="/privacy-policy"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Privacy
                    </Button>
                </li>
                <li>
                    <Button
                        href="/terms-of-service"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Terms
                    </Button>
                </li>
                <li>
                    <Button
                        href="/support"
                        size="sm"
                        intent="lighted"
                        inner-class="font-normal"
                    >
                        Support
                    </Button>
                </li>
            </ul>
        </div>

        <Separator />

        <div class="text-center text-sm text-gray-500 dark:text-gray-400">
            © 2025 DayDo. Built with modern technology for the modern world.
        </div>
    </footer>
</template>
