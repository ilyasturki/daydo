import type { SSEType } from '~~/shared/types/sse'
import type { CrudUrlsReadOnly } from '~/types/crud-urls'
import { createLogger } from '~~/shared/utils/create-logger'
import { hasChanges } from '~/utils/utils'
import { useClientId } from './use-client-id'
import { useSSE } from './use-sse'

export interface UseTableReadonlyOptions {
    immediate?: boolean
}

export interface SelectBase {
    id: string
}
export interface InsertBase {
    id?: string
}

export function useTableReadonly<
    TSelect extends SelectBase,
    // oxlint-disable-next-line typescript/no-unnecessary-type-parameters
    TUpdate extends Partial<TSelect>,
>(name: string, crudUrls: CrudUrlsReadOnly, options?: UseTableReadonlyOptions) {
    const { immediate = true } = options ?? {}

    type TSSE = SSEType<TSelect, TUpdate>
    const logger = createLogger(name)

    const {
        data: fetchData,
        execute: refetch,
        status: fetchStatus,
    } = useFetch<TSelect[]>(crudUrls.read, {
        immediate,
        watch: false,
    })

    const records: Ref<TSelect[]> = ref([])
    watch(
        fetchData,
        () => {
            if (fetchData.value !== undefined) {
                records.value = fetchData.value
                logger.info(`Fetched ${name}`, records.value)
            }
        },
        { immediate: true },
    )

    const clientId = useClientId()

    const { restart: restartSSE } = useSSE<TSSE>(
        crudUrls.stream,
        (event) => {
            logger.debug('SSE Event received', event)
            switch (event.action) {
                case 'add': {
                    const index = records.value.findIndex(
                        (t) => t.id === event.payload.id,
                    )
                    if (index === -1) {
                        logger.info(`Adding record`, event.payload)
                        records.value.push(event.payload)
                    } else if (
                        records.value[index] === undefined
                        || hasChanges(records.value[index], event.payload)
                    ) {
                        logger.info(
                            `Record already exists, updating`,
                            event.payload,
                        )
                        records.value[index] = event.payload
                    } else {
                        logger.info(`Record already exists`, event)
                    }
                    break
                }
                case 'remove': {
                    const index = records.value.findIndex(
                        (t) => t.id === event.payload.id,
                    )
                    if (index === -1) {
                        logger.info(`Record already removed`, event)
                    } else {
                        logger.info(`Removing record`, event.payload)
                        records.value.splice(index, 1)
                    }
                    break
                }
                case 'update': {
                    const { id, fields } = event.payload

                    const index = records.value.findIndex((t) => t.id === id)
                    if (index === -1 || records.value[index] === undefined) {
                        logger.warn(
                            `Cannot update ${name}. Record not found`,
                            event,
                        )
                    } else if (hasChanges(records.value[index], fields)) {
                        logger.info(`Updating record`, { id, fields })
                        records.value[index] = {
                            ...records.value[index],
                            ...fields,
                        }
                    } else {
                        logger.info(`Record has no changes`, event)
                    }
                    break
                }
            }
        },
        { immediate },
    )

    return {
        records,

        fetchStatus,
        isPending: computed(() => fetchStatus.value === 'pending'),

        clientId,
        refresh: () => {
            void refetch()
            restartSSE()
        },

        logger,
    }
}
