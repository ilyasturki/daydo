<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

type PinInputProps = {
    class?: HTMLAttributes['class']
}

defineOptions({
    inheritAttrs: false,
})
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
        class="flex items-center"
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
                        type: 'pin',
                    }),
                    'text-center',
                    props.class,
                )
            "
        />
    </PinInputRoot>
</template>
