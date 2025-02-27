import * as v from 'valibot'

export const UUIDSchema = v.pipe(
    v.string(),
    v.uuid('The UUID is badly formatted.'),
)
export const QuerySchema = v.object({
    clientUUID: v.exactOptional(UUIDSchema),
})
export const IDParamSchema = v.object({
    id: UUIDSchema,
})
