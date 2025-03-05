<script setup lang="ts">
const props = defineProps<{
    content: string
}>()

defineSlots<{
    default: void
}>()
</script>

<template>
    <TooltipRoot>
        <TooltipTrigger>
            <slot />
        </TooltipTrigger>

        <TooltipPortal>
            <TooltipContent
                class="animate-in rounded bg-gray-800 px-2 py-1 text-gray-100 shadow-md fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 dark:bg-gray-100 dark:text-gray-900"
            >
                <UiText
                    as="p"
                    variant="caption"
                >
                    {{ props.content }}
                </UiText>
                <TooltipArrow
                    class="text-gray-800 dark:text-gray-100"
                    fill="currentColor"
                />
            </TooltipContent>
        </TooltipPortal>
    </TooltipRoot>
</template>
