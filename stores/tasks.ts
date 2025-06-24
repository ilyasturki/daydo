import { parse } from 'valibot'
import omit from 'lodash-es/omit'

export const useTasksStore = defineStoreComposable('tasks', () => {
    const tasks = ref<TaskSelect[]>([])
    const isFetched = ref(false)

    useFetch(`/api/tasks`)
        .then((data) => {
            tasks.value = (data.data.value ?? []).map((task) => {
                return {
                    ...task,
                    createdAt: new Date(task.createdAt),
                    updatedAt: new Date(task.updatedAt),
                }
            })
            isFetched.value = true

            logger.trace('Initialisation tasks fetched')
        })
        .catch((error: unknown) => {
            logger.error('Failed to fetch tasks', error)
        })

    // useSSETasks((event) => {
    //     if (event.clientId === useClientId().value) {
    //         logger.info('SSE Event ignored. Same client ID', event)
    //         return
    //     }

    //     logger.info('SSE Event received', event)
    //     switch (event.action) {
    //         case 'add':
    //             tasks.value.push(event.payload)
    //             break
    //         case 'remove':
    //             const index = tasks.value.findIndex(
    //                 (t) => t.id === event.payload,
    //             )
    //             if (index !== -1) {
    //                 tasks.value.splice(index, 1)
    //             }
    //             break
    //         case 'update':
    //             const { id, fields } = event.payload

    //             const taskIndex = tasks.value.findIndex((t) => t.id === id)
    //             if (taskIndex === -1) {
    //                 logger.error('Cannot update task. Task not found', event)
    //             } else {
    //                 tasks.value[taskIndex] = {
    //                     ...tasks.value[taskIndex],
    //                     ...fields,
    //                 }
    //             }
    //             break
    //         case 'batch-update':
    //             for (const { id, fields } of event.payload) {
    //                 const taskIndex = tasks.value.findIndex((t) => t.id === id)
    //                 if (taskIndex === -1) {
    //                     logger.error('Cannot update task. Task not found', id)
    //                     continue
    //                 }
    //                 tasks.value[taskIndex] = {
    //                     ...tasks.value[taskIndex],
    //                     ...fields,
    //                 }
    //             }
    //             break
    //     }
    // })

    const user = useRequiredUser()

    const {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
        optimisticBatchUpdate,
    } = useOptimisticPattern<TaskSelect>(tasks)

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
                query: {
                    clientUUID: useClientId().value,
                },
            }),
        )
    }

    async function removeTask(id: TaskDelete) {
        const index = tasks.value.findIndex((t) => t.id === id)
        if (index === -1) {
            logger.error('Cannot remove task. Task not found', id)
            return
        }

        await optimisticRemove(index, () =>
            $fetch(`/api/tasks/${id}`, {
                method: 'DELETE',
                query: {
                    clientUUID: useClientId().value,
                },
            }),
        )
    }

    async function updateTask(id: string, fields: TaskUpdateClient) {
        const taskIndex = tasks.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            logger.error('Cannot update task. Task not found', id)
            return
        }

        await optimisticUpdate(taskIndex, fields, () =>
            $fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                body: fields,
                query: {
                    clientUUID: useClientId().value,
                },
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
            const taskIndex = tasks.value.findIndex((t) => t.id === id)
            if (taskIndex === -1) {
                // Skip updates for non-existing tasks
                logger.error(`Task not found for update: ${id}`)
                continue
            }
            // Record the valid update
            validUpdates.push({ id, index: taskIndex, fields })
        }

        await optimisticBatchUpdate(validUpdates, () =>
            $fetch(`/api/tasks/batch-update`, {
                method: 'POST',
                // Don't need to send the index to the server
                body: validUpdates.map((item) => omit(item, 'index')),
                query: {
                    clientUUID: useClientId().value,
                },
            }),
        )
    }

    return {
        tasks: readonly(tasks),
        isFetched: readonly(isFetched),

        addTask,
        removeTask,
        updateTask,
        batchUpdateTasks,
    }
})
