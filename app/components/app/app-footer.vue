<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

import AppLogo from '~/components/app/app-logo.vue'
import Button from '~/components/ui/button/button.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'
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
                    <NavLink
                        href="/privacy-policy"
                        size="sm"
                        intent="vibrant"
                        inner-class="font-normal"
                    >
                        Privacy
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        href="/terms-of-service"
                        size="sm"
                        intent="vibrant"
                        inner-class="font-normal"
                    >
                        Terms
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        href="/support"
                        size="sm"
                        intent="vibrant"
                        inner-class="font-normal"
                    >
                        Support
                    </NavLink>
                </li>
            </ul>
        </div>

        <Separator />

        <div class="text-center text-sm text-gray-500 dark:text-gray-400">
            © 2025 DayDo. Built with modern technology for the modern world.
        </div>
    </footer>
</template>
