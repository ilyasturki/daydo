<script setup lang="ts">
import { Tooltip } from 'reka-ui/namespaced'

const props = defineProps<{
    content: string
}>()

defineSlots<{
    default: () => void
}>()
</script>

<template>
    <Tooltip.Root>
        <Tooltip.Trigger :as-child="true">
            <slot />
        </Tooltip.Trigger>

        <Tooltip.Portal>
            <Tooltip.Content
                class="animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 z-tooltip flex rounded bg-gray-800 px-2 py-1 shadow-md dark:bg-gray-100"
            >
                <p class="text-gray-200 dark:text-gray-900">
                    {{ props.content }}
                </p>
                <Tooltip.Arrow
                    class="text-gray-800 dark:text-gray-100"
                    fill="currentColor"
                />
            </Tooltip.Content>
        </Tooltip.Portal>
    </Tooltip.Root>
</template>
