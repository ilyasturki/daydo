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

import emblaCarouselVue from 'embla-carousel-vue'
const [emblaRef, emblaApi] = emblaCarouselVue({
    watchDrag: () => {
        logger.debug('watchDrag')
        return true
    },
})

onMounted(() => {
    if (emblaApi.value === undefined) {
        logger.warn('emblaApi is undefined')
        return
    }
    // emblaApi.value.on('pointerDown', () => {
    //     logger.debug('pointerDown')
    // })
})
</script>

<template>
    dateList :: {{ dateList }}

    <UiButton @drag="logger.debug('clicked button')"> TEST </UiButton>
    <div
        ref="emblaRef"
        class="w-full overflow-hidden border-2 p-5 select-none"
    >
        <div class="flex">
            <input
                class="w-20 border-2"
                type="text"
                model-value="hsjlhsdklgjs"
                name="test"
            />
            <div
                v-for="date in dateList"
                :key="date.toString()"
                class="max-w-full flex-[0_0_auto]"
            >
                <TaskListContainer
                    :date="date"
                    :task-list="taskList"
                />
            </div>
        </div>
    </div>
</template>
<style scoped>
.embla {
    overflow: hidden;
}
.embla__container {
    display: flex;
}
.embla__slide {
    flex: 0 0 50%;
    min-width: 0;
}
</style>
