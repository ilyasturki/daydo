export const useQueue = () => {
    const updateQueue = ref<Map<string, TaskUpdateClient>>(new Map())

    async function flushUpdate(
        fetch: (payload: TaskUpdatePayload) => Promise<void>,
    ) {
        if (updateQueue.value.size === 0) {
            logger.warn('No tasks to patch')
            return
        }

        for (const [id, fields] of updateQueue.value) {
            await fetch({ id, fields })
        }

        updateQueue.value.clear()
    }
    const flushUpdatesDebounced = useDebounceFn(flushUpdate, 500, {
        maxWait: 2000,
    })

    function updateQueueAdd(id: string, fields: TaskUpdateClient) {
        if (updateQueue.value.has(id)) {
            const existingFields = updateQueue.value.get(id)
            updateQueue.value.set(id, { ...existingFields, ...fields })
            return
        }

        updateQueue.value.set(id, fields)
    }

    async function queueUpdate(
        { id, fields }: TaskUpdatePayload,
        fetch: (payload: TaskUpdatePayload) => Promise<void>,
    ) {
        updateQueueAdd(id, fields)
        await flushUpdatesDebounced(fetch)
    }

    return {
        queueUpdate,
    }
}
