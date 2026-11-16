<script setup lang="ts">
import type { SplitterGroupProps as RekaSplitterGroupProps } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Splitter } from 'reka-ui/namespaced'

interface Props {
    direction: RekaSplitterGroupProps['direction']
    autoSaveId?: RekaSplitterGroupProps['autoSaveId']

    class?: ClassValue
}

const props = defineProps<Props>()

defineSlots<{ default: () => void }>()
</script>

<template>
    <Splitter.Group
        :direction="props.direction"
        :auto-save-id="props.autoSaveId"
        :class="props.class"
    >
        <slot />
    </Splitter.Group>
</template>
