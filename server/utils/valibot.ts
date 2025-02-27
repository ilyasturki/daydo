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

export const PlainDateSchema = v.custom<`${number}-${number}-${number}`>(
    (input) =>
        typeof input === 'string' ? /^\d{4}-\d{2}-\d{2}$/.test(input) : false,
    "The date must be in the format 'YYYY-MM-DD'.",
)

/**
 * Wraps the provided schema to make all its fields optional.
 *
 * @param schema - The schema to wrap.
 * @returns A new schema with all fields from the original schema set to optional.
 */
export function wrapExactOptional<
    T extends Record<
        string,
        v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>
    >,
>(schema: T): { [K in keyof T]: v.ExactOptionalSchema<T[K], undefined> } {
    const result = {} as {
        [K in keyof T]: v.ExactOptionalSchema<T[K], undefined>
    }
    for (const key in schema) {
        result[key] = v.exactOptional(schema[key])
    }
    return result
}
