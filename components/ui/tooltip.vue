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
        <TooltipTrigger as-child>
            <slot />
        </TooltipTrigger>

        <TooltipPortal>
            <TooltipContent
                class="animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 flex rounded bg-primary-800 px-2 py-1 shadow-md dark:bg-primary-100"
            >
                <UiText
                    variant="tooltip"
                    class="text-primary-200 dark:text-primary-900"
                >
                    {{ props.content }}
                </UiText>
                <TooltipArrow
                    class="text-primary-800 dark:text-primary-100"
                    fill="currentColor"
                />
            </TooltipContent>
        </TooltipPortal>
    </TooltipRoot>
</template>
