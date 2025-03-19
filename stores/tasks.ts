import { parse } from 'valibot'
import omit from 'lodash-es/omit'

export const useTasksStore = defineStoreComposable('tasks', () => {
    const taskList = ref<TaskSelect[]>([])
    const isFetched = ref(false)

    useFetch(`/api/tasks`)
        .then((data) => {
            taskList.value = data.data.value ?? []
            isFetched.value = true

            logger.start('Initialisation tasks fetched')
        })
        .catch((error: unknown) => {
            logger.error('Failed to fetch tasks', error)
        })

    useSSETasks((event) => {
        logger.info('SSE Event received', event)
    })

    const user = useRequiredUser()

    const {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
        optimisticBatchUpdate,
    } = useOptimisticPattern<TaskSelect>(taskList)

    async function addTask(task: TaskInsertClient) {
        const fullTask: TaskInsert = {
            ...task,
            userId: user.value.id,
        }

        const parsedTask = parse(TaskInsertSchema, fullTask)
        await optimisticPush(parsedTask, () =>
            $fetch('/api/tasks', {
                method: 'POST',
                body: parsedTask,
            }),
        )
    }

    async function deleteTask(id: TaskDelete) {
        const index = taskList.value.findIndex((t) => t.id === id)
        if (index === -1) {
            logger.error('Cannot remove task. Task not found', id)
            return
        }

        await optimisticRemove(index, () =>
            $fetch(`/api/tasks/${id}`, {
                method: 'DELETE',
            }),
        )
    }

    async function updateTask(id: string, fields: TaskUpdateClient) {
        const taskIndex = taskList.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            logger.error('Cannot update task. Task not found', id)
            return
        }

        await optimisticUpdate(taskIndex, fields, () =>
            $fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                body: fields,
            }),
        )
    }

    async function batchUpdateTasks(batchTaskPayload: TaskBatchUpdateClient) {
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

        logger.debug('Batch update tasks', validUpdates)

        await optimisticBatchUpdate(validUpdates, () =>
            $fetch(`/api/tasks/batch-update`, {
                method: 'POST',
                // Don't need to send the index to the server
                body: validUpdates.map((item) => omit(item, 'index')),
            }),
        )
    }

    return {
        taskList: readonly(taskList),
        isFetched: readonly(isFetched),

        addTask,
        deleteTask,
        updateTask,
        batchUpdateTasks,
    }
})
