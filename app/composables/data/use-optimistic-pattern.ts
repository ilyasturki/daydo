import { logger } from '~~/shared/utils/logger'
import { useToast } from '~/components/ui/toast/use-toast'

export function useOptimisticPattern<T>(list: Ref<T[]>) {
    const { toastError } = useToast()

    function pushWithRollback(item: T) {
        const index = list.value.push(item) - 1
        return () => {
            list.value.splice(index, 1)
        }
    }
    function removeWithRollback(index: number) {
        const [removedItem] = list.value.splice(index, 1)
        if (removedItem === undefined) {
            logger.error(
                'Failed to remove item. Item not found at index',
                index,
            )
            return () => {
                logger.warn('No-op rollback for failed remove operation')
            }
        }
        return () => {
            list.value.splice(index, 0, removedItem)
        }
    }
    function updateWithRollback(index: number, fields: Partial<T>) {
        const item = list.value[index]
        if (item === undefined) {
            logger.error(
                'Failed to update item. Item not found at index',
                index,
            )
            return () => {
                logger.warn('No-op rollback for failed remove operation')
            }
        }
        const itemBeforeUpdate = { ...item }
        list.value[index] = {
            ...itemBeforeUpdate,
            ...fields,
        }
        return () => {
            list.value[index] = itemBeforeUpdate
        }
    }

    async function optimisticPush<R>(item: T, asyncOp: () => Promise<R>) {
        return await executeOptimisticTransaction(
            () => pushWithRollback(item),
            asyncOp,
        )
    }
    async function optimisticRemove<R>(
        index: number,
        asyncOp: () => Promise<R>,
    ) {
        return await executeOptimisticTransaction(
            () => removeWithRollback(index),
            asyncOp,
        )
    }
    async function optimisticUpdate(
        index: number,
        fields: Partial<T>,
        asyncOp: () => Promise<unknown>,
    ) {
        return await executeOptimisticTransaction(
            () => updateWithRollback(index, fields),
            asyncOp,
        )
    }

    function optimisticUpdateWithManualRollback(
        index: number,
        fields: Partial<T>,
    ) {
        const rollback = updateWithRollback(index, fields)
        return {
            rollback,
            triggerRollback: (error: unknown) => {
                handleRollback(error, rollback)
            },
        }
    }

    /**
     * A helper for optimistic updates.
     * @param updateFn A function that performs an optimistic update and returns a rollback function.
     * @param asyncOp A function that returns a promise representing the async operation.
     */
    async function executeOptimisticTransaction<R>(
        updateFn: () => () => void,
        asyncOp: () => Promise<R>,
    ) {
        const rollback = updateFn()
        return await executeTransaction(asyncOp, rollback)
    }

    async function executeTransaction<R>(
        asyncOp: () => Promise<R>,
        rollback: () => void,
    ) {
        return await asyncOp().catch((error: unknown) => {
            handleRollback(error, rollback)
        })
    }

    function handleRollback(error: unknown, rollback: () => void) {
        logger.error('Failed to execute async operation. Rollback', error)
        rollback()
        toastError({
            icon: 'alert',
            title: 'Operation failed',
            description:
                'The operation could not be completed. Please try again.',
        })
    }

    return {
        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
        optimisticUpdateWithManualRollback,

        executeTransaction,
    }
}
