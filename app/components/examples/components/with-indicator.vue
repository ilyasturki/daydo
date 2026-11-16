<script setup lang="ts">
import Text from '~/components/ui/text/text.vue'

const props = defineProps<{ label: string }>()
defineSlots<{ default: () => void }>()
</script>

<template>
    <div class="flex items-center gap-5">
        <slot />
        <Text intent="muted">({{ props.label }})</Text>
    </div>
</template>
