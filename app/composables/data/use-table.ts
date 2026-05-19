import type { GenericSchema } from 'valibot'
import { parse } from 'valibot'

import type { CrudUrls } from '~/types/crud-urls'
import type {
    InsertBase,
    SelectBase,
    UseTableReadonlyOptions,
} from './use-table-readonly'
import { useToast } from '~/components/ui/toast/use-toast'
import { useCrud } from '~/composables/data/use-crud'
import { useTableReadonly } from './use-table-readonly'

export type SelectMutBase = SelectBase
export type InsertMutBase = InsertBase

export interface UseTableOptions<
    TInsert extends InsertMutBase,
    TContextFields extends Partial<TInsert>,
> extends UseTableReadonlyOptions {
    getContextFields: () => TContextFields
}

export function useTable<
    TSelect extends SelectMutBase,
    TInsert extends InsertMutBase,
    TInsertOutput extends SelectMutBase,
    TUpdate extends Partial<TSelect>,
    TContextFields extends Partial<TInsert>,
>(
    name: string,
    crudUrls: CrudUrls,
    insertSchema: GenericSchema<TInsert, TInsertOutput>,
    updateSchema: GenericSchema<TUpdate>,
    insertOutputToSelect: (output: TInsertOutput) => TSelect,
    options: UseTableOptions<TInsert, TContextFields>,
) {
    const { records, fetchStatus, isPending, clientId, refresh, logger } =
        useTableReadonly<TSelect, TUpdate>(name, crudUrls, options)

    const { toastError } = useToast()

    const { postResource, deleteResource, patchResource } = useCrud<
        TSelect,
        TInsertOutput,
        TUpdate
    >(crudUrls, clientId.value)

    function addClient(record: Omit<TInsert, keyof TContextFields>) {
        const contextFields = options.getContextFields()
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        const recordToSend = parse(insertSchema, {
            ...record,
            ...contextFields,
        } as unknown as TInsert)
        const recordSelect = insertOutputToSelect(recordToSend)

        const existingIndex = records.value.findIndex(
            (t) => t.id === recordSelect.id,
        )
        if (existingIndex !== -1) {
            logger.info('Record already exists, updating in-place', {
                id: recordSelect.id,
            })
            const previous = records.value[existingIndex]
            records.value[existingIndex] = recordSelect
            const rollback = () => {
                if (previous === undefined) {
                    records.value.splice(existingIndex, 1)
                    return
                }
                records.value[existingIndex] = previous
            }
            return { record: recordToSend, rollback }
        }

        const index = records.value.push(recordSelect) - 1
        const rollback = () => {
            records.value.splice(index, 1)
        }
        return { record: recordToSend, rollback }
    }
    async function addServer(record: TInsertOutput) {
        return await postResource(record)
    }

    async function add(newRecord: Omit<TInsert, keyof TContextFields>) {
        const { record, rollback } = addClient(newRecord)
        return await addServer(record).catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
            return undefined
        })
    }

    function addSynchronous(newRecord: Omit<TInsert, keyof TContextFields>) {
        const { record, rollback } = addClient(newRecord)
        addServer(record).catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
        })
        return record
    }

    function removeClient(id: string) {
        const index = records.value.findIndex((t) => t.id === id)

        if (index === -1) {
            logger.error('Failed to remove item. Item not found', { id })
            return {
                removedItem: undefined,
                rollback: () => {
                    logger.warn('No-op rollback for failed remove operation')
                },
            }
        }

        const [removedItem] = records.value.splice(index, 1)

        if (removedItem === undefined) {
            logger.error('Failed to remove item. Item undefined', { id, index })
            return {
                removedItem: undefined,
                rollback: () => {
                    logger.warn('No-op rollback for failed remove operation')
                },
            }
        }

        return {
            removedItem,
            rollback: () => {
                records.value.splice(index, 0, removedItem)
            },
        }
    }
    async function removeServer(id: string) {
        return await deleteResource(id)
    }
    async function remove(id: string) {
        const { rollback } = removeClient(id)
        return await removeServer(id).catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
            return undefined
        })
    }
    function removeSynchronous(id: string) {
        const { removedItem, rollback } = removeClient(id)
        removeServer(id).catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
        })
        return removedItem
    }

    function updateClient(id: string, fields: TUpdate) {
        const index = records.value.findIndex((t) => t.id === id)
        const item = records.value[index]
        if (item === undefined) {
            logger.error(
                'Failed to update item. Item not found at index',
                index,
            )
            return {
                updatedItem: undefined,
                rollback: () => {
                    logger.warn('No-op rollback for failed update operation')
                },
            }
        }
        const itemBeforeUpdate = { ...item }
        const updatedItem = {
            ...itemBeforeUpdate,
            ...fields,
        }
        records.value[index] = updatedItem
        return {
            updatedItem,
            rollback: () => {
                records.value[index] = itemBeforeUpdate
            },
        }
    }
    async function updateServer(id: string, fields: TUpdate) {
        return await patchResource(id, fields)
    }
    async function update(id: string, fields: TUpdate) {
        const validatedFields = parse(updateSchema, fields)

        const { rollback } = updateClient(id, validatedFields)
        return await updateServer(id, validatedFields).catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
            return undefined
        })
    }
    function updateSynchronous(id: string, fields: TUpdate) {
        const validatedFields = parse(updateSchema, fields)

        const { updatedItem, rollback } = updateClient(id, validatedFields)
        updateServer(id, validatedFields).catch((error) => {
            logger.error('Failed to execute async operation. Rollback', error)
            rollback()
            toastError({
                icon: 'alert',
                title: 'Operation failed',
                description:
                    'The operation could not be completed. Please try again.',
            })
        })

        return updatedItem
    }

    return {
        records,

        fetchStatus,
        isPending,

        refresh,

        add,
        addSynchronous,

        remove,
        removeSynchronous,

        update,
        updateSynchronous,
    }
}
