<script lang="ts" setup>
// Manual import for ide type inference
import { Temporal } from '#imports'

const props = withDefaults(
    defineProps<{
        taskList: TaskSelect[] | readonly TaskSelect[]
        date: Temporal.PlainDate
        isPreview?: boolean
    }>(),
    { isPreview: false },
)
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

// Can't use useArrayFilter because taskList is readonly
const taskListFiltered = computed(() => {
    return props.taskList.filter((task) => {
        const taskDate = Temporal.PlainDate.from(task.date)
        return taskDate.equals(props.date)
    })
})

const pendingTasks = computed(() =>
    taskListFiltered.value.filter((task) => task.status === 'pending'),
)
const completedTasks = computed(() =>
    taskListFiltered.value.filter((task) => task.status === 'completed'),
)

const pendingTaskList = useTemplateRef('pendingTaskList')
const completedTaskList = useTemplateRef('completedTaskList')
function addPendingTask() {
    const task: TaskInsertClient = {
        id: crypto.randomUUID(),
        index: 0,
        date: props.date.toString(),
        status: 'pending',
    }
    pendingTaskList.value?.addItem(task)
}

function onTaskChangeStatus(id: string, status: TaskStatus) {
    const task = taskListFiltered.value.find((task) => task.id === id)
    if (task === undefined) {
        logger.error("Can't change status, task not found", id)
        return
    }

    const [removeList, addList] =
        status === 'pending' ?
            [completedTaskList.value, pendingTaskList.value]
        :   [pendingTaskList.value, completedTaskList.value]

    if (removeList === null || addList === null) {
        logger.error('Component not full mounted')
        return
    }

    removeList.deleteItem(id)
    const newTask = { ...task, index: 0, status }
    addList.addItem(newTask)
}

const isThereAnyTask = computed(() => taskListFiltered.value.length > 0)
</script>

<template>
    <div :class="cn('flex flex-col gap-5 xs:w-sm', useAttrs().class ?? '')">
        <TaskListHeader
            :formated-date="formatedDate"
            :is-preview="props.isPreview"
            @to-current-day="emit('toCurrentDay')"
            @to-previous-day="emit('toPreviousDay')"
            @to-next-day="emit('toNextDay')"
        />

        <UiButton
            v-if="!props.isPreview"
            label="Add Task"
            icon="base-icon:plus"
            size="sm"
            @click="addPendingTask"
        />

        <div
            v-if="!isThereAnyTask"
            class="mt-2 flex items-center justify-center gap-5 text-gray-500 dark:text-gray-400"
        >
            <div>
                <UiIcon
                    name="tabler:box-off"
                    class="size-16"
                />
            </div>

            <div>
                <UiText class="font-medium text-gray-500 dark:text-gray-400">
                    No Tasks Today
                </UiText>
            </div>
        </div>

        <TaskList
            ref="pendingTaskList"
            :task-list="pendingTasks"
            :is-preview="props.isPreview"
            @change-status="onTaskChangeStatus"
        />

        <div
            v-if="completedTasks.length > 0"
            class="flex items-center gap-3"
        >
            <UiSeparator orientation="horizontal" />
            <UiText
                class="text-sm font-medium text-gray-500 dark:text-gray-400"
            >
                COMPLETED
            </UiText>
            <UiSeparator orientation="horizontal" />
        </div>

        <TaskList
            ref="completedTaskList"
            :task-list="completedTasks"
            :is-preview="props.isPreview"
            @change-status="onTaskChangeStatus"
        />
    </div>
</template>
