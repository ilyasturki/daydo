<script setup lang="ts">
const emit = defineEmits<{
    complete: [value: number]
    update: [value: number]
}>()
function handleComplete(values: string[]) {
    const value = parseInt(values.join(''), 10)
    emit('complete', value)
}
function handleUpdate(values: string[]) {
    const value = parseInt(values.join(''), 10)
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
            :key="id"
            :index="index"
            :otp="true"
            :class="
                cn(
                    inputVariants({
                        size: 'squared',
                        variant: 'default',
                        type: 'pin',
                    }),
                    useAttrs().class ?? '',
                )
            "
        />
    </PinInputRoot>
</template>
