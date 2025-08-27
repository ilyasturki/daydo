export const useOptimisticPattern = <T>(list: Ref<T[]>) => {
    type UpdatePayload = {
        index: number
        fields: Partial<T>
    }

    const { toastError } = useToast()

    /**
     * A helper for optimistic updates.
     * @param updateFn A function that performs an optimistic update and returns a rollback function.
     * @param asyncOp A function that returns a promise representing the async operation.
     */
    async function executeOptimisticTransaction(
        updateFn: () => () => void,
        asyncOp: () => Promise<unknown>,
    ) {
        const rollback = updateFn()
        await asyncOp().catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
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
    function updateWithRollback({ index, fields }: UpdatePayload) {
        const itemBeforeUpdate = { ...list.value[index] }
        list.value[index] = {
            ...itemBeforeUpdate,
            ...fields,
        }
        return () => {
            list.value[index] = itemBeforeUpdate
        }
    }

    async function optimisticPush(item: T, asyncOp: () => Promise<unknown>) {
        return executeOptimisticTransaction(
            () => pushWithRollback(item),
            asyncOp,
        )
    }
    async function optimisticRemove(
        index: number,
        asyncOp: () => Promise<unknown>,
    ) {
        return executeOptimisticTransaction(
            () => removeWithRollback(index),
            asyncOp,
        )
    }
    async function optimisticUpdate(
        payload: UpdatePayload,
        asyncOp: () => Promise<unknown>,
    ) {
        return executeOptimisticTransaction(
            () => updateWithRollback(payload),
            asyncOp,
        )
    }

    return {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
    }
}
