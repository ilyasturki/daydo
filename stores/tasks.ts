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

    useSSE('/api/tasks/stream', (newTasks) => {
        log('Tasks SSE', newTasks)
        taskList.value = newTasks
    })

    async function addTask(task: InsertTask) {
        const newTask = {
            id: crypto.randomUUID(),
            createdAt: Temporal.Now.instant().epochSeconds,
            ...task,
            title: task.title ?? null,
            description: task.description ?? null,
            status: task.status ?? null,
        }
        taskList.value.push(newTask)
        const undo = () => {
            const index = taskList.value.findIndex((t) => t.id === newTask.id)
            if (index !== -1) {
                taskList.value.splice(index, 1)
            }
        }

        const { success } = await safeFetch('/api/tasks', {
            method: 'POST',
            body: newTask,
        })
        if (!success) {
            undo()
        }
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

        const { success } = await safeFetch(`/api/tasks/${id}`, {
            method: 'DELETE',
        })
        if (!success) {
            undo()
        }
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
        const { success } = await safeFetch(`/api/tasks/${id}`, {
            method: 'PATCH',
            body: taskData,
        })
        if (!success) {
            undo()
        }
    }

    async function batchPatchRequest(
        batchTaskPayload: BatchUpdateTasks,
        undo: () => void,
    ) {
        const { success } = await safeFetch(`/api/tasks/batch-update`, {
            method: 'POST',
            body: batchTaskPayload,
        })
        if (!success) {
            undo()
        }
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
