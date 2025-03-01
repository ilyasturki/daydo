import { parse } from 'valibot'
import { TaskInsertClientSchema } from '~/shared/valibot/task-schema'

export const useTasksStore = defineStoreComposable('tasks', () => {
    const taskList = ref<TaskSelect[]>([])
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

    useSSETasks((event) => {
        logger.info('SSE Event received', event)
    })

    const {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
        optimisticBatchUpdate,
    } = useOptimisticPattern(taskList)

    async function addTask(task: TaskInsert) {
        const parsedTask = parse(TaskInsertClientSchema, task)
        await optimisticPush(parsedTask, () =>
            safeFetch('/api/tasks', {
                method: 'POST',
                body: parsedTask,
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

    async function updateTask(id: string, fields: TaskUpdate) {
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

    async function batchUpdateTasks(batchTaskPayload: TaskBatchUpdate) {
        const validUpdates: Array<{
            index: number
            id: string
            fields: TaskUpdate
        }> = []
        if (batchTaskPayload.length === 0) {
            return
        }
        if (batchTaskPayload.length === 1) {
            await updateTask(batchTaskPayload[0].id, batchTaskPayload[0].fields)
            return
        }

        for (const { id, fields } of batchTaskPayload) {
            const taskIndex = taskList.value.findIndex((t) => t.id === id)
            if (taskIndex === -1) {
                // Skip updates for non-existing tasks
                logger.error(`Task not found for update: ${id}`)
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
        updateTasks: batchUpdateTasks,
    }
})
