export type BatchUpdate<T> = {
    id: string
    fields: Partial<T>
}[]
