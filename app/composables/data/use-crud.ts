import type { CrudUrlsMutable } from '~/types/crud-urls'
import type { InsertMutBase, SelectMutBase } from './use-table'

export function useCrud<
    TSelect extends SelectMutBase,
    // oxlint-disable-next-line typescript/no-unnecessary-type-parameters
    TInsert extends InsertMutBase,
    // oxlint-disable-next-line typescript/no-unnecessary-type-parameters
    TUpdate extends Partial<SelectMutBase>,
>(crudUrls: CrudUrlsMutable, clientUUID: string) {
    function postResource(data: TInsert) {
        return $fetch<TSelect>(crudUrls.create, {
            method: 'POST',
            body: data,
            query: { clientUUID },
        }) as Promise<TSelect>
    }

    function deleteResource(id: string) {
        return $fetch<TSelect>(crudUrls.delete(id), {
            method: 'DELETE',
            query: { clientUUID },
        }) as Promise<TSelect>
    }

    function patchResource(id: string, fields: TUpdate) {
        return $fetch<TSelect>(crudUrls.update(id), {
            method: 'PATCH',
            body: fields,
            query: { clientUUID },
        }) as Promise<TSelect>
    }

    return { postResource, deleteResource, patchResource }
}
