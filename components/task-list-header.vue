<script lang="ts" setup>
const props = defineProps<{
    formatedDate: string
}>()
const emit = defineEmits<{
    toCurrentDay: []
    toPreviousDay: []
    toNextDay: []
}>()
</script>

<template>
    <header
        class="flex justify-stretch *:relative *:not-first:rounded-s-none *:not-last:rounded-e-none *:not-last:border-e-0"
    >
        <UiTooltip content="Previous day">
            <UiButton
                icon="base-icon:chevron-left"
                icon-size="1.8em"
                @click="emit('toPreviousDay')"
            />
        </UiTooltip>
        <UiButton
            class="flex-auto text-lg"
            @click="emit('toCurrentDay')"
            >{{ props.formatedDate }}
        </UiButton>
        <UiTooltip content="Next day">
            <UiButton
                icon="base-icon:chevron-right"
                icon-size="1.8em"
                @click="emit('toNextDay')"
            />
        </UiTooltip>
    </header>
</template>
