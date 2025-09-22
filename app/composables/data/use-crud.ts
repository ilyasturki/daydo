import type {
    InsertBase,
    SelectBase,
    UpdateBase,
} from '~/composables/data/use-table'

type URL = `/api/tasks`

export function useCrud<
    TSelect extends SelectBase,
    TInsert extends InsertBase,
    TUpdate extends UpdateBase,
>(baseUrl: URL, clientUUID: string) {
    function postResource(data: TInsert) {
        return $fetch<TSelect>(baseUrl, {
            method: 'POST',
            body: data,
            query: {
                clientUUID,
            },
        }) as Promise<TSelect>
    }

    function deleteResource(id: string) {
        return $fetch<TSelect>(`${baseUrl}/${id}`, {
            method: 'DELETE',
            query: {
                clientUUID,
            },
        }) as Promise<TSelect>
    }

    function patchResource(id: string, fields: TUpdate) {
        return $fetch<TSelect>(`${baseUrl}/${id}`, {
            method: 'PATCH',
            body: fields,
            query: {
                clientUUID,
            },
        }) as Promise<TSelect>
    }

    return { postResource, deleteResource, patchResource }
}
