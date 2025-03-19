export const useOptimisticPattern = <T>(list: Ref<T[]>) => {
    /**
     * A helper for optimistic updates.
     * @param updateFn A function that performs an optimistic update and returns a rollback function.
     * @param asyncOp A function that returns a promise with an object containing a `success` flag.
     */
    async function executeOptimisticTransaction(
        updateFn: () => () => void,
        asyncOp: () => Promise<unknown>,
    ) {
        const rollback = updateFn()
        await asyncOp().catch(() => {
            logger.error('Failed to execute async operation. Rollback')
            rollback()
        })
    }

    function pushWithRollback(item: T) {
        const index = list.value.push(item) - 1
        return () => {
            list.value.splice(index, 1)
        }
    }
    function removeWithRollback(index: number) {
        const [removedItem] = list.value.splice(index, 1)
        return () => {
            list.value.splice(index, 0, removedItem)
        }
    }
    function updateWithRollback(index: number, fields: Partial<T>) {
        const itemBeforeUpdate = { ...list.value[index] }
        list.value[index] = {
            ...itemBeforeUpdate,
            ...fields,
        }
        return () => {
            list.value[index] = itemBeforeUpdate
        }
    }
    function batchUpdateWithRollback(
        updates: Array<{ index: number; fields: Partial<T> }>,
    ) {
        const rollbackFunctions: Array<() => void> = []

        // Loop through each update request
        for (const { index, fields } of updates) {
            // Make a shallow copy of the task for potential rollback
            const itemBeforeUpdate = { ...list.value[index] }

            // Update the task locally
            list.value[index] = {
                ...itemBeforeUpdate,
                ...fields,
            }

            rollbackFunctions.push(() => {
                list.value[index] = itemBeforeUpdate
            })
        }

        // Create a combined rollback function for all updates
        return () => {
            rollbackFunctions.forEach((fn) => {
                fn()
            })
        }
    }

    async function optimisticPush(
        item: T,
        asyncOp: () => Promise<{ success: boolean }>,
    ) {
        return executeOptimisticTransaction(
            () => pushWithRollback(item),
            asyncOp,
        )
    }
    async function optimisticRemove(
        index: number,
        asyncOp: () => Promise<{ success: boolean }>,
    ) {
        return executeOptimisticTransaction(
            () => removeWithRollback(index),
            asyncOp,
        )
    }
    async function optimisticUpdate(
        index: number,
        fields: Partial<T>,
        asyncOp: () => Promise<{ success: boolean }>,
    ) {
        return executeOptimisticTransaction(
            () => updateWithRollback(index, fields),
            asyncOp,
        )
    }
    async function optimisticBatchUpdate(
        updates: Array<{ index: number; fields: Partial<T> }>,
        asyncOp: () => Promise<{ success: boolean }>,
    ) {
        return executeOptimisticTransaction(
            () => batchUpdateWithRollback(updates),
            asyncOp,
        )
    }

    return {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
        optimisticBatchUpdate,
    }
}
