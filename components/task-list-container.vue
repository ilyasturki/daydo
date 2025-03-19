<script lang="ts" setup>
// Manual import for ide type inference
import { Temporal } from '#imports'

const props = defineProps<{
    taskList: TaskSelect[]
    date: Temporal.PlainDate
}>()
const emit = defineEmits<{
    toCurrentDay: []
    toPreviousDay: []
    toNextDay: []
}>()

const { language } = useNavigatorLanguage()
const formatedDate = computed(() => {
    return props.date.toLocaleString(language.value || 'en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})

// const pendingTasks = computed(() =>
//     taskList.value.filter((task) => task.status === 'pending'),
// )
// const completedTasks = computed(() =>
//     taskList.value.filter((task) => task.status === 'completed'),
// )

// Keep taskList reactivity
const { taskList } = toRefs(props)
const { addItem } = useTaskListOrder(taskList)
function addEmptyTask() {
    const task = {
        id: crypto.randomUUID(),
        index: 0,
        date: props.date.toString(),
    }
    addItem(task)
}
</script>

<template>
    <div :class="cn('flex flex-col gap-5 rounded', useAttrs().class ?? '')">
        <TaskListHeader
            :formated-date="formatedDate"
            @to-current-day="emit('toCurrentDay')"
            @to-previous-day="emit('toPreviousDay')"
            @to-next-day="emit('toNextDay')"
        />

        <UiButton
            label="Add Task"
            icon="base-icon:plus"
            size="sm"
            @click="addEmptyTask"
        />

        <TaskList :task-list="taskList" />
    </div>
</template>
