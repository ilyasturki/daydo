import { Temporal } from 'temporal-polyfill'
import type {
    BatchUpdateTasks,
    InsertTask,
    SelectTask,
    UpdateTask,
} from '@/server/db/types'

export const useTasksStore = defineStoreComposable('tasks', () => {
    const taskList = ref<SelectTask[]>([])
    const tasksLoaded = ref(false)

    useFetch(`/api/tasks`).then((data) => {
        taskList.value = data.data.value ?? []
        tasksLoaded.value = true
    })

    const { data: streamedTasksStr, close } =
        useEventSource('/api/tasks/stream')
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const streamedTasks = computed(() => {
        return streamedTasksStr.value ? JSON.parse(streamedTasksStr.value) : []
    })
    watch(streamedTasks, (newTasks) => {
        log('Tasks SSE', newTasks)
        taskList.value = newTasks
    })

    async function addTask(task: InsertTask) {
        taskList.value.push({
            id: crypto.randomUUID(),
            createdAt: Temporal.Now.instant().epochSeconds,
            ...task,
            index: task.index ?? null,
            title: task.title ?? null,
            description: task.description ?? null,
            status: task.status ?? null,
        })
        await $fetch('/api/tasks', {
            method: 'POST',
            body: task,
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok && response._data.success) {
                    log('task added')
                    return
                }

                console.error('Error adding task :', response.statusText)
                taskList.value = taskList.value.filter((t) => t.id !== task.id)
            },
        })
    }
    async function deleteTask(id: string) {
        const taskIndex = taskList.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            console.error('Task not found for deletion')
            return
        }
        const [removedTasks] = taskList.value.splice(taskIndex, 1)
        const undo = () => {
            taskList.value.splice(taskIndex, 0, removedTasks)
        }

        await $fetch(`/api/tasks/${id}`, {
            // Must use as any until it's resolved https://github.com/nuxt/nuxt/issues/19077
            method: 'DELETE',
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok && response._data.success) {
                    log('task deleted')
                    return
                }

                console.error('Error deleting task :', response.statusText)
                undo()
            },
        })
    }

    async function updateTask(id: string, taskData: UpdateTask) {
        const taskIndex = taskList.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            console.error('Task not found for update')
            return
        }

        const taskBeforeUpdate = { ...taskList.value[taskIndex] }
        taskList.value[taskIndex] = {
            ...taskBeforeUpdate,
            ...taskData,
        }
        const undo = () => {
            taskList.value[taskIndex] = taskBeforeUpdate
        }

        await patchRequest(id, taskData, undo)
    }

    async function updateTasks(batchTaskPayload: BatchUpdateTasks) {
        const undoFunctions: Array<() => void> = []
        const validUpdates: BatchUpdateTasks = []

        // Loop through each update request
        for (const { id, taskData } of batchTaskPayload) {
            const taskIndex = taskList.value.findIndex((t) => t.id === id)
            if (taskIndex === -1) {
                console.error(`Task not found for update: ${id}`)
                continue // Skip updates for non-existing tasks
            }

            // Make a shallow copy of the task for potential rollback
            const taskBeforeUpdate = { ...taskList.value[taskIndex] }

            // Update the task locally
            taskList.value[taskIndex] = {
                ...taskBeforeUpdate,
                ...taskData,
            }

            // Record the valid update and its undo action
            validUpdates.push({ id, taskData })
            undoFunctions.push(() => {
                taskList.value[taskIndex] = taskBeforeUpdate
            })
        }

        // Create a combined undo function for all updates
        const undo = () => {
            undoFunctions.forEach((fn) => fn())
        }

        // Perform the batch patch request with the valid updates
        await batchPatchRequest(validUpdates, undo)
    }

    async function patchRequest(
        id: string,
        taskData: UpdateTask,
        undo: () => void,
    ) {
        await $fetch(`/api/tasks/${id}`, {
            method: 'PATCH',
            body: taskData,
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok && response._data.success) {
                    log('task updated')
                    return
                }

                console.error('Error updating task :', response.statusText)
                undo()
            },
        })
    }

    async function batchPatchRequest(
        batchTaskPayload: BatchUpdateTasks,
        undo: () => void,
    ) {
        await $fetch(`/api/tasks/batch-update`, {
            method: 'POST',
            body: batchTaskPayload,
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok) {
                    log('batch tasks updated')
                    return
                }

                console.error('Error updating tasks :', response.statusText)
                undo()
            },
        })
    }

    return {
        taskList,
        tasksLoaded,

        addTask,
        deleteTask,
        updateTask,
        updateTasks,
    }
})
