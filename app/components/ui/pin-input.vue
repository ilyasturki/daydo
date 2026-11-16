<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { PinInput } from 'reka-ui/namespaced'

import { inputVariants } from '~/components/ui/input/input-variants'

interface PinInputProps {
    class?: ClassValue
}

defineOptions({
    inheritAttrs: false,
})

const props = defineProps<PinInputProps>()
const emit = defineEmits<{
    complete: [value: string]
    update: [value: string]
}>()

function handleComplete(values: (number | undefined)[]) {
    const value = values.join('')
    emit('complete', value)
}
function handleUpdate(values: (number | undefined)[]) {
    const value = values.join('')
    emit('update', value)
}
</script>

<template>
    <PinInput.Root
        type="number"
        placeholder="○"
        class="flex"
        @complete="handleComplete"
        @update:model-value="handleUpdate"
    >
        <PinInput.Input
            v-for="(id, index) in 6"
            v-bind="$attrs"
            :key="id"
            :index="index"
            :otp="true"
            autocomplete="off"
            :class="
                inputVariants({
                    isGrouped: 'pinInput',
                    class: ['w-full text-center', props.class],
                })
            "
        />
    </PinInput.Root>
</template>
