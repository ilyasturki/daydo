<script lang="ts" setup>
import Separator from '~/components/ui/separator/separator.vue'

const props = defineProps<{
    decorative?: boolean
}>()
defineSlots<{ default: () => void }>()
</script>

<template>
    <div
        class="flex w-full items-center gap-2"
        :role="props.decorative ? 'separator' : 'none'"
    >
        <Separator
            :decorative="true"
            size="unset"
            class="grow"
        />
        <p class="text-muted-foreground"><slot /></p>
        <Separator
            :decorative="true"
            size="unset"
            class="grow"
        />
    </div>
</template>
