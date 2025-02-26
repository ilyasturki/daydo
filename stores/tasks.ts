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

    useFetch(`/api/tasks`)
        .then((data) => {
            taskList.value = data.data.value ?? []
            tasksLoaded.value = true

            logger.start('Initialisation tasks fetched')
        })
        .catch((error: unknown) => {
            logger.error('Failed to fetch tasks', error)
        })

    useSSE<SelectTask[]>('/api/tasks/stream', (newTasks) => {
        if (!newTasks) {
            logger.error('Failed to parse SSE event')
            return
        }

        taskList.value = newTasks
        logger.info('SSE Event received')
    })

    const {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
        optimisticBatchUpdate,
    } = useOptimisticPattern(taskList)

    async function addTask(task: InsertTask) {
        const newTask = {
            id: crypto.randomUUID(),
            createdAt: Temporal.Now.instant().epochSeconds,
            ...task,
            title: task.title ?? null,
            description: task.description ?? null,
            status: task.status ?? null,
        }

        await optimisticPush(newTask, () =>
            safeFetch('/api/tasks', {
                method: 'POST',
                body: newTask,
            }),
        )
    }

    async function deleteTask(id: string) {
        const index = taskList.value.findIndex((t) => t.id === id)
        if (index === -1) {
            console.error('Cannot remove task. Task not found', id)
            return
        }

        await optimisticRemove(index, () =>
            safeFetch(`/api/tasks/${id}`, {
                method: 'DELETE',
            }),
        )
    }

    async function updateTask(id: string, fields: UpdateTask) {
        const taskIndex = taskList.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            console.error('Cannot update task. Task not found', id)
            return
        }

        await optimisticUpdate(taskIndex, fields, () =>
            safeFetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                body: fields,
            }),
        )
    }

    async function updateTasks(batchTaskPayload: BatchUpdateTasks) {
        const validUpdates: Array<{
            index: number
            id: string
            fields: UpdateTask
        }> = []
        for (const { id, fields } of batchTaskPayload) {
            const taskIndex = taskList.value.findIndex((t) => t.id === id)
            if (taskIndex === -1) {
                // Skip updates for non-existing tasks
                console.error(`Task not found for update: ${id}`)
                continue
            }
            // Record the valid update
            validUpdates.push({ id, index: taskIndex, fields })
        }

        await optimisticBatchUpdate(validUpdates, () =>
            safeFetch(`/api/tasks/batch-update`, {
                method: 'POST',
                body: validUpdates,
            }),
        )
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
