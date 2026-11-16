<script setup lang="ts">
import type {
    SplitterPanelEmits as RekaSplitterPanelEmits,
    SplitterPanelProps as RekaSplitterPanelProps,
} from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { useEmitAsProps } from 'reka-ui'
import { Splitter } from 'reka-ui/namespaced'

interface SplitterPanelProps {
    collapsible?: RekaSplitterPanelProps['collapsible']
    maxSize?: RekaSplitterPanelProps['maxSize']
    minSize?: RekaSplitterPanelProps['minSize']
    order?: RekaSplitterPanelProps['order']

    class?: ClassValue
}
type SplitterPanelEmits = RekaSplitterPanelEmits

const props = defineProps<SplitterPanelProps>()
const emit = defineEmits<SplitterPanelEmits>()

defineSlots<{ default: () => void }>()

const emitsAsProps = useEmitAsProps(emit)

const splitterPanelRef = useTemplateRef('splitter-panel')
defineExpose({
    collapse: () => splitterPanelRef.value?.collapse(),
    expand: () => splitterPanelRef.value?.expand(),
    getSize: () => splitterPanelRef.value?.getSize() ?? 0,
    resize: (size: number) => splitterPanelRef.value?.resize(size),
})
</script>

<template>
    <Splitter.Panel
        ref="splitter-panel"
        :collapsible="props.collapsible"
        :max-size="props.maxSize"
        :min-size="props.minSize"
        :order="props.order"
        :class="props.class"
        v-bind="emitsAsProps"
    >
        <slot />
    </Splitter.Panel>
</template>
