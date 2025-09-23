import type { GenericSchema } from 'valibot'
import { parse } from 'valibot'

import type { SSEType } from '~~/shared/types/sse'
import { useToast } from '~/components/ui/toast/use-toast'
import { useRequiredUser } from '~/composables/auth/use-required-user'
import { useCrud } from '~/composables/data/use-crud'
import { useClientId } from './use-client-id'
import { useSSE } from './use-sse'

export interface SelectBase {
    id: string
    createdAt: string
    updatedAt: string
    userId: string
}
export interface InsertBase {
    id?: string
    createdAt?: string
    updatedAt?: string
    userId: string
}
export interface UpdateBase {
    id?: string
    createdAt?: string
    updatedAt?: string
    userId?: string
}

export function useTable<
    TSelect extends SelectBase,
    TInsert extends InsertBase,
    TInsertOutput extends SelectBase,
    TUpdate extends UpdateBase,
>(
    tableName: 'tasks',
    insertSchema: GenericSchema<TInsert, TInsertOutput>,
    updateSchema: GenericSchema<TUpdate>,
    insertOutputToSelect: (output: TInsertOutput) => TSelect,
) {
    type TSSE = SSEType<TSelect, TUpdate>

    const records: Ref<TSelect[]> = ref([])
    const isPending = ref(true)

    const logger = createLogger({ tag: tableName, level: LogLevels.warn })

    const apiUrl = `/api/${tableName}` as const
    useFetch<TSelect[]>(apiUrl)
        .then((data) => {
            records.value = data.data.value ?? []
            isPending.value = false

            logger.trace(`Initialisation ${tableName} fetched`)
        })
        .catch((error: unknown) => {
            logger.error(`Failed to fetch ${tableName}`, error)
        })

    const clientId = useClientId()

    useSSE<TSSE>(`${apiUrl}/stream`, (event) => {
        if (event.clientId === clientId.value) {
            logger.info('SSE Event ignored. Same client ID', event)
            return
        }

        logger.info('SSE Event received', event)
        switch (event.action) {
            case 'add':
                records.value.push(event.payload)
                break
            case 'remove': {
                const index = records.value.findIndex(
                    (t) => t.id === event.payload.id,
                )
                if (index === -1) {
                    logger.error(
                        `SSE: Cannot remove ${tableName}. Record not found`,
                        event,
                    )
                } else {
                    records.value.splice(index, 1)
                }
                break
            }
            case 'update': {
                const { id, fields } = event.payload

                const tableIndex = records.value.findIndex((t) => t.id === id)
                if (
                    tableIndex === -1
                    || records.value[tableIndex] === undefined
                ) {
                    logger.error(
                        `SSE: Cannot update ${tableName}. Record not found`,
                        event,
                    )
                } else {
                    records.value[tableIndex] = {
                        ...records.value[tableIndex],
                        ...fields,
                    }
                }
                break
            }
        }
    })

    const user = useRequiredUser()
    const { postResource, deleteResource, patchResource } = useCrud<
        TSelect,
        TInsertOutput,
        TUpdate
    >(apiUrl, clientId.value)
    const { toastError } = useToast()

    function addClient(record: Omit<TInsert, 'userId'>) {
        const recordToSend = parse(insertSchema, {
            ...record,
            userId: user.value.id,
        })
        const recordSelect = insertOutputToSelect(recordToSend)
        const index = records.value.push(recordSelect) - 1
        const rollback = () => {
            records.value.splice(index, 1)
        }
        return { record: recordToSend, rollback }
    }
    async function addServer(record: TInsertOutput) {
        return await postResource(record)
    }

    async function add(newRecord: Omit<TInsert, 'userId'>) {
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
        })
    }

    function addSynchronous(newRecord: Omit<TInsert, 'userId'>) {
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
        elements: readonly(records),
        mutableElements: records,
        isPending: readonly(isPending),

        addClient,
        addServer,
        add,
        addSynchronous,

        removeClient,
        removeServer,
        remove,
        removeSynchronous,

        updateClient,
        updateServer,
        update,
        updateSynchronous,
    }
}
