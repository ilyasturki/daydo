<script lang="ts" setup>
// Manual import for ide type inference
import { Temporal } from '#imports'
import type { HTMLAttributes } from 'vue'

const props = withDefaults(
    defineProps<{
        taskList: TaskSelect[] | readonly TaskSelect[]
        date: Temporal.PlainDate
        isCurrentDay: boolean
        isPreview?: boolean
        class?: HTMLAttributes['class']
    }>(),
    { isPreview: false },
)
const emit = defineEmits<{
    toDay: [date: Temporal.PlainDate]
}>()

function goToDay(dayOffset: number) {
    const newDte = props.date.add({ days: dayOffset })
    emit('toDay', newDte)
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

// const target = useTemplateRef('target')
// const isVisible = useElementCompleteVisibility(target)
</script>

<template>
    <li
        ref="target"
        :class="
            tv({
                base: 'flex flex-col gap-5 transition-transform duration-300',
            })({ class: props.class })
        "
    >
        <TaskListHeader
            :formated-date="formatedDate"
            :show-navigation="props.isCurrentDay"
            @to-current-day="goToDay(0)"
            @to-previous-day="goToDay(-1)"
            @to-next-day="goToDay(1)"
        />

        <UiButton
            v-if="!props.isPreview"
            icon="base-icon:plus"
            size="sm"
            @click="addPendingTask"
        >
            Add Task
        </UiButton>

        <TaskListContainer
            ref="taskList"
            :task-list="props.taskList"
            :date="props.date"
            :is-preview="props.isPreview"
        />
    </li>
</template>
