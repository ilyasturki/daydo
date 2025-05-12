<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { inputVariants } from '@/components/ui/input/input-variants'

defineOptions({
    inheritAttrs: false,
})

type PinInputProps = {
    class?: HTMLAttributes['class']
}
const props = defineProps<PinInputProps>()
const emit = defineEmits<{
    complete: [value: string]
    update: [value: string]
}>()

function handleComplete(values: string[]) {
    const value = values.join('')
    emit('complete', value)
}
function handleUpdate(values: string[]) {
    const value = values.join('')
    emit('update', value)
}
</script>

<template>
    <PinInputRoot
        type="number"
        placeholder="○"
        class="flex *:not-first:rounded-l-none *:not-nth-last-2:rounded-r-none"
        @complete="handleComplete"
        @update:model-value="handleUpdate"
    >
        <PinInputInput
            v-for="(id, index) in 6"
            v-bind="$attrs"
            :key="id"
            :index="index"
            :otp="true"
            autocomplete="off"
            :class="
                cn(
                    inputVariants({
                        intent: 'primary',
                        isGrouped: true,
                    }),
                    'text-center',
                    props.class,
                )
            "
        />
    </PinInputRoot>
</template>
