<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'

import Button from '~/components/ui/button/button.vue'

defineSlots<{
    sidebar: [
        {
            showContent: () => void
        },
    ]
    content: void
}>()

const state = ref<'sidebar' | 'content'>('sidebar')
const breakpoints = useBreakpoints(breakpointsTailwind)
const isMobile = breakpoints.smaller('md')

const isSidebarVisible = computed(() => {
    return state.value === 'sidebar' || !isMobile.value
})
const isContentVisible = computed(() => {
    return state.value === 'content' || !isMobile.value
})

function toSidebar() {
    state.value = 'sidebar'
}
function toContent() {
    state.value = 'content'
}
</script>

<template>
    <div class="flex flex-col gap-5 md:flex-row">
        <nav
            v-if="isSidebarVisible"
            class="w-full space-y-1 md:w-64 md:flex-shrink-0"
        >
            <slot
                name="sidebar"
                :show-content="toContent"
            />
        </nav>

        <div
            v-if="isContentVisible"
            class="w-full md:flex-1"
        >
            <Button
                v-if="isMobile"
                intent="ghost"
                size="sm"
                icon="undo"
                @click="toSidebar"
            />

            <slot name="content" />
        </div>
    </div>
</template>
