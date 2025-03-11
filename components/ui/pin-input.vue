<script setup lang="ts">
const emit = defineEmits<{
    complete: [value: number]
}>()
function handleComplete(values: string[]) {
    const value = parseInt(values.join(''), 10)
    emit('complete', value)
}
</script>

<template>
    <PinInputRoot
        type="number"
        placeholder="○"
        class="m-5 flex items-center"
        @complete="handleComplete"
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
