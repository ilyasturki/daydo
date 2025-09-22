import { logger } from '~~/shared/utils/logger'
import { useToast } from '~/components/ui/toast/use-toast'

export function useOptimisticPattern<T>(list: Ref<T[]>) {
    const { toastError } = useToast()

    function localAdd(item: T) {
        const index = list.value.push(item) - 1
        return () => {
            list.value.splice(index, 1)
        }
    }
    function localRemove(index: number) {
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
    function localUpdate(index: number, fields: Partial<T>) {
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

    async function optimisticPush<R>(item: T, apiCallFn: () => Promise<R>) {
        const rollback = localAdd(item)
        return await apiCallFn().catch((error) => {
            handleRollback(error, rollback)
        })
    }
    async function optimisticRemove<R>(
        index: number,
        apiCallFn: () => Promise<R>,
    ) {
        const rollback = localRemove(index)
        return await apiCallFn().catch((error) => {
            handleRollback(error, rollback)
        })
    }
    async function optimisticUpdate<R>(
        index: number,
        fields: Partial<T>,
        apiCallFn: () => Promise<R>,
    ) {
        const rollback = localUpdate(index, fields)
        return await apiCallFn().catch((error) => {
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
        localAdd,
        localRemove,
        localUpdate,

        optimisticPush,
        optimisticRemove,
        optimisticUpdate,
    }
}
