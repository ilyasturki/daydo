<script lang="ts" setup>
// Manual import for ide type inference
import { Temporal } from '#imports'

type DayTaskProps = {
    taskList: TaskSelect[] | readonly TaskSelect[]
    date: Temporal.PlainDate
    isCurrentDay: boolean
    isPreview?: boolean
    class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<DayTaskProps>(), { isPreview: false })
const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
}>()

function goToDay(dayOffset: number) {
    const newDate = props.date.add({ days: dayOffset })
    emit('toDay', newDate)
}

const { language } = useNavigatorLanguage()
const formatedDate = computed(() => {
    return props.date.toLocaleString(language.value || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})

const taskListElement = useTemplateRef('taskList')
function addPendingTask() {
    taskListElement.value?.addPendingTask()
}
</script>

<template>
    <div
        ref="target"
        :class="cn('flex flex-col gap-5', props.class)"
    >
        <TaskListHeader
            :formated-date="formatedDate"
            :show-navigation="props.isCurrentDay"
            @to-current-day="goToDay(0)"
            @to-previous-day="goToDay(-1)"
            @to-next-day="goToDay(1)"
        />

        <div class="flex">
            <UiButton
                v-if="!props.isPreview"
                icon="plus"
                size="sm"
                class="flex-grow"
                @click="addPendingTask"
            >
                Add Task
            </UiButton>
        </div>

        <TaskListContainer
            ref="taskList"
            :task-list="props.taskList"
            :date="props.date"
            :is-preview="props.isPreview"
        />
    </div>
</template>
