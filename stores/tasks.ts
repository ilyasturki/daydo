import { parse } from 'valibot'
import type { SSETasks } from '@/server/types/sse'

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

    // const url = computed(() => {
    //     return `/api/tasks/stream`
    //     // const params = new URLSearchParams({ clientUUID: clientId.value })
    //     // return `/api/tasks/stream?${params.toString()}`
    // })
    useSSE(`/api/tasks/stream`, (event: SSETasks) => {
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

    const { queueUpdate } = useQueue()

    async function updateTask({ id, fields }: TaskUpdatePayloadClient) {
        const taskIndex = tasks.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            logger.error('Cannot update task. Task not found', id)
            return
        }

        await optimisticUpdate({ index: taskIndex, fields }, () =>
            queueUpdate({ id, fields }, async ({ id, fields }) =>
                $fetch(`/api/tasks/${id}`, {
                    method: 'PATCH',
                    body: fields,
                    query: {
                        clientUUID: clientId.value,
                    },
                }),
            ),
        )
    }

    return {
        tasks: readonly(tasks),
        isFetched: readonly(isFetched),

        addTask,
        removeTask,
        updateTask,
    }
})
