export interface CrudUrlsReadOnly {
    read: string
    stream: string
}
export interface CrudUrlsMutable {
    create: string
    delete: (id: string) => string
    update: (id: string) => string
}
export type CrudUrls = CrudUrlsReadOnly & CrudUrlsMutable

export function createCrudUrls(baseUrl: string): CrudUrls {
    return {
        read: baseUrl,
        stream: `${baseUrl}/stream`,
        create: baseUrl,
        delete: (id: string) => `${baseUrl}/${id}`,
        update: (id: string) => `${baseUrl}/${id}`,
    }
}
