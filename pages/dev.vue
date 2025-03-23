<script setup lang="ts">
definePageMeta({
    middleware: 'only-dev',
})

const currentDate = ref(Temporal.Now.plainDateISO())
const dateList = computed(() => {
    const offset = 5
    return Array.from({ length: offset * 2 + 1 }, (_, index) => {
        const dayOffset = index - offset
        return currentDate.value.add({ days: dayOffset })
    })
})
const { taskList } = useTasksStore()
</script>

<template>dateList :: {{ dateList }}</template>
