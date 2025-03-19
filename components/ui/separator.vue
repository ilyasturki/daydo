<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'

type SeparatorProps = {
    orientation: string
    decorative?: boolean

    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SeparatorProps>(), {
    decorative: true,
})
</script>

<template>
    <Separator
        :orientation="props.orientation"
        :decorative="props.decorative"
        :class="
            cn(
                'relative',
                'bg-gray-300 dark:bg-gray-600',
                'data-[orientation=horizontal]:my-2 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:mx-2 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
                props.class,
            )
        "
    />
</template>
