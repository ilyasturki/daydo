<script lang="ts" setup>
import { generateKeyBetween } from 'fractional-indexing'
// Manual import for ide type inference
import { Temporal, type TaskSelect } from '#imports'
import { isEmpty } from 'lodash'

const props = defineProps<{
    pendingTasks: TaskSelect[]
    completedTasks: TaskSelect[]
    date: Temporal.PlainDate
}>()
const emit = defineEmits<{
    update: [id: string, task: TaskUpdate]
    remove: [id: string]
}>()

const hasTasks = computed(
    () => props.pendingTasks.length > 0 || props.completedTasks.length > 0,
)

const sections = computed(() => {
    const out: { label?: string; tasks: TaskSelect[] }[] = []
    if (props.pendingTasks.length) {
        out.push({ tasks: props.pendingTasks })
    }
    if (props.completedTasks.length) {
        out.push({ label: 'COMPLETED', tasks: props.completedTasks })
    }
    return out
})

function onTaskChangeStatus(id: string, status: TaskStatus) {
    const list =
        status === 'pending' ? props.pendingTasks : props.completedTasks

    const firstTask = list.at(0)
    // The new task will be added before the first pending task
    const sortKeyBelow = firstTask?.sortKey ?? undefined
    const sortKey = generateKeyBetween(undefined, sortKeyBelow)
    emit('update', id, {
        sortKey,
        status,
    })
}

function onUpdate(id: string, task: TaskUpdate) {
    const { status, ...restTask } = task
    if (status !== undefined) {
        onTaskChangeStatus(id, status)
    }

    if (isEmpty(restTask)) {
        return
    }
    emit('update', id, restTask)
}
function onRemove(id: string) {
    emit('remove', id)
}
</script>

<template>
    <div v-if="hasTasks">
        <template
            v-for="(section, idx) in sections"
            :key="idx"
        >
            <!-- only show the separator for completed section -->
            <UiSeparator
                v-if="section.label"
                :label="section.label"
                class="my-4"
            />

            <TaskList
                :tasks="section.tasks"
                @update="onUpdate"
                @remove="onRemove"
            />
        </template>
    </div>

    <EmptyTaskList v-else />
</template>
