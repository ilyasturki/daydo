import { Temporal } from 'temporal-polyfill'
import * as v from 'valibot'

export const TaskInsertSchema = v.strictObject({
    id: v.optional(UUIDSchema, () => crypto.randomUUID()),
    userId: UUIDSchema,
    createdAt: v.optional(
        v.pipe(v.number(), v.minValue(0), v.integer(), v.finite()),
        () => Temporal.Now.instant().epochMilliseconds,
    ),
    updatedAt: v.optional(
        v.pipe(v.number(), v.minValue(0), v.integer(), v.finite()),
        () => Temporal.Now.instant().epochMilliseconds,
    ),
    sortKey: v.pipe(
        v.string(),
        v.minLength(1, 'sortKey cannot be empty'),
        // allow letters, digits, and “.” between segments :contentReference[oaicite:2]{index=2}
        v.regex(
            /^[0-9A-Za-z]+(?:\.[0-9A-Za-z]+)*$/,
            'sortKey must be alphanumeric segments separated by dots',
        ),
    ),
    title: v.optional(v.string('The title must be a string.')),
    description: v.optional(v.string('The description must be a string.')),
    date: v.pipe(
        v.string('The date must be a string.'),
        v.nonEmpty('Please enter the date.'),
        v.isoDate('The date must be in the format "YYYY-MM-DD".'),
    ),
    status: v.optional(v.picklist(['pending', 'completed']), 'pending'),
})

export const TaskDeleteSchema = UUIDSchema
export const TaskUpdateSchema = v.partial(TaskInsertSchema)
export const TaskBatchUpdateSchema = v.array(
    v.strictObject({
        id: v.string(),
        fields: TaskUpdateSchema,
    }),
    'The batch update must be an array of task updates.',
)
