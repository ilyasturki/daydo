import { parse } from 'valibot'

export const useTasksStore = defineStoreComposable('tasks', () => {
    const user = useRequiredUser()

    const tasks = ref<TaskSelect[]>([])
    const isFetched = ref(false)

    useFetch(`/api/tasks`)
        .then((data) => {
            tasks.value = data.data.value ?? []
            isFetched.value = true

            logger.trace('Initialisation tasks fetched')
        })
        .catch((error: unknown) => {
            logger.error('Failed to fetch tasks', error)
        })

    const clientId = useClientId()

    useSSETasks((event) => {
        if (event.clientId === clientId.value) {
            // logger.info('SSE Event ignored. Same client ID', event)
            return
        }

        logger.info('SSE Event received', event)
        switch (event.action) {
            case 'add':
                tasks.value.push(event.payload)
                break
            case 'remove':
                const index = tasks.value.findIndex(
                    (t) => t.id === event.payload,
                )
                if (index !== -1) {
                    tasks.value.splice(index, 1)
                }
                break
            case 'update':
                const { id, fields } = event.payload

                const taskIndex = tasks.value.findIndex((t) => t.id === id)
                if (taskIndex === -1) {
                    logger.error('Cannot update task. Task not found', event)
                } else {
                    tasks.value[taskIndex] = {
                        ...tasks.value[taskIndex],
                        ...fields,
                    }
                }
                break
        }
    })

    const { optimisticPush, optimisticRemove, optimisticUpdate } =
        useOptimisticPattern<TaskSelect>(tasks)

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
                    clientUUID: clientId.value,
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
                    clientUUID: clientId.value,
                },
            }),
        )
    }

    const updateQueue = ref<Map<string, TaskUpdateClient>>(new Map())

    async function flushQueue() {
        if (updateQueue.value.size === 0) {
            logger.warn('No tasks to patch')
            return
        }

        for (const [id, fields] of updateQueue.value) {
            await $fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                body: fields,
                query: {
                    clientUUID: clientId.value,
                },
            })
        }

        updateQueue.value.clear()
    }

    const flushUpdatesDebounced = useDebounceFn(flushQueue, 500, {
        maxWait: 2000,
    })

    function queueUpdate(id: string, fields: TaskUpdateClient) {
        if (updateQueue.value.has(id)) {
            const existingFields = updateQueue.value.get(id)
            updateQueue.value.set(id, { ...existingFields, ...fields })
        } else {
            updateQueue.value.set(id, fields)
        }
    }

    async function updateTask(id: string, fields: TaskUpdateClient) {
        const taskIndex = tasks.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            logger.error('Cannot update task. Task not found', id)
            return
        }

        await optimisticUpdate(taskIndex, fields, async () => {
            queueUpdate(id, fields)
            await flushUpdatesDebounced()
        })
    }

    return {
        tasks: readonly(tasks),
        isFetched: readonly(isFetched),

        addTask,
        removeTask,
        updateTask,
    }
})
