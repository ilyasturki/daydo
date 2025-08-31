import { exactOptional, object, pipe, string, uuid } from 'valibot'

export const UUIDSchema = pipe(string(), uuid('The UUID is badly formatted.'))

export const ClientIdSchema = object({
    clientUUID: exactOptional(UUIDSchema),
})
export const IDParamSchema = object({
    id: UUIDSchema,
})
