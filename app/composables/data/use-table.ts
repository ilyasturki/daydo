import type { GenericSchema } from 'valibot'
import { parse } from 'valibot'

import type { SSEType } from '~~/shared/types/sse'
import { useRequiredUser } from '~/composables/auth/use-required-user'
import { useClientId } from './use-client-id'
import { useOptimisticPattern } from './use-optimistic-pattern'
import { useQueue } from './use-queue'
import { useSSE } from './use-sse'

interface SelectBase {
    id: string
    createdAt: string
    updatedAt: string
    userId: string
}
interface InsertBase {
    id?: string
    createdAt?: string
    updatedAt?: string
    userId: string
}
interface UpdateBase {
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
    updateToPartialSelect: (output: TUpdate) => Partial<TSelect>,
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

    const {
        optimisticPush,
        optimisticRemove,
        optimisticUpdateWithManualRollback,
        executeTransaction,
    } = useOptimisticPattern<TSelect>(records)

    const { queueUpdate } = useQueue<TUpdate>()

    async function add(record: Omit<TInsert, 'userId'>) {
        const recordToSend = parse(insertSchema, {
            ...record,
            userId: user.value.id,
        })
        const recordSelect = insertOutputToSelect(recordToSend)

        return await optimisticPush(recordSelect, () =>
            $fetch<TSelect>(apiUrl, {
                method: 'POST',
                body: recordToSend,
                query: {
                    clientUUID: clientId.value,
                },
            }),
        )
    }

    function addSynchronous(record: Omit<TInsert, 'userId'>) {
        const recordToSend = parse(insertSchema, {
            ...record,
            userId: user.value.id,
        })
        const recordSelect = insertOutputToSelect(recordToSend)

        optimisticPush(
            recordSelect,
            () =>
                $fetch<TSelect>(apiUrl, {
                    method: 'POST',
                    body: recordToSend,
                    query: {
                        clientUUID: clientId.value,
                    },
                }) as Promise<TSelect>,
        ).then((dbRecord) => {
            if (dbRecord !== recordSelect) {
                logger.error('Optimistic push failed. Rollback initiated', {
                    expected: recordSelect,
                    received: dbRecord,
                })
            }
        })

        return recordSelect
    }

    async function remove(id: string) {
        const index = records.value.findIndex((t) => t.id === id)
        if (index === -1) {
            logger.error(`Cannot remove ${tableName}. Element not found`, id)
            return
        }

        return await optimisticRemove<TSelect>(
            index,
            () =>
                $fetch<TSelect>(`${apiUrl}/${id}`, {
                    method: 'DELETE',
                    query: {
                        clientUUID: clientId.value,
                    },
                }) as Promise<TSelect>,
        )
    }

    async function update(
        id: string,
        payload: TUpdate,
        { debounce = true } = {},
    ) {
        const tableIndex = records.value.findIndex((t) => t.id === id)
        if (tableIndex === -1) {
            logger.error('Cannot update record, not found :', id)
            return
        }

        const validatedPayload = parse(updateSchema, payload)
        const partialSelect = updateToPartialSelect(validatedPayload)

        const patch = (updatePayload: { id: string; fields: TUpdate }) =>
            $fetch<TSelect>(`${apiUrl}/${updatePayload.id}`, {
                method: 'PATCH',
                body: updatePayload.fields,
                query: { clientUUID: clientId.value },
            })

        const { triggerRollback, rollback } =
            optimisticUpdateWithManualRollback(tableIndex, partialSelect)
        if (debounce) {
            queueUpdate(
                { id, fields: validatedPayload },
                patch,
                triggerRollback,
            )
        } else {
            await executeTransaction(
                () => patch({ id, fields: validatedPayload }),
                rollback,
            )
        }
    }

    return {
        elements: readonly(records),
        mutableElements: records,
        isPending: readonly(isPending),

        add,
        addSynchronous,
        remove,
        update,
    }
}
