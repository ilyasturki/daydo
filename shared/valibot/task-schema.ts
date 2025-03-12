import {
    createInsertSchema,
    createSelectSchema,
    createUpdateSchema,
} from 'drizzle-valibot'
import * as v from 'valibot'
import { tasks } from '~/server/database/schema'
import { UUIDSchema, wrapExactOptional } from './utils'

const TaskSchema = {
    id: v.optional(UUIDSchema, () => crypto.randomUUID()),
    createdAt: v.optional(
        v.pipe(v.number(), v.minValue(0), v.integer()),
        () => Temporal.Now.instant().epochSeconds,
    ),
    index: v.pipe(v.number(), v.minValue(0), v.integer()),
    title: v.optional(v.string('The title must be a string.'), ''),
    description: v.optional(v.string('The description must be a string.'), ''),
    date: v.pipe(
        v.string('The date must be a string.'),
        v.nonEmpty('Please enter the date.'),
        v.isoDate('The date must be in the format "YYYY-MM-DD".'),
    ),
    status: v.optional(v.picklist(['pending', 'completed']), 'pending'),
}

export const TaskSelectServerSchema = createSelectSchema(tasks)
export const TaskSelectClientSchema = v.omit(TaskSelectServerSchema, ['userId'])

export const TaskInsertServerSchema = createInsertSchema(tasks, TaskSchema)
export const TaskInsertClientSchema = v.omit(TaskInsertServerSchema, ['userId'])

export const TaskUpdateSchema = createUpdateSchema(
    tasks,
    wrapExactOptional(TaskSchema),
)

export const TaskBatchUpdateSchema = v.array(
    v.object({
        id: v.string(),
        fields: TaskUpdateSchema,
    }),
    'The batch update must be an array of task updates.',
)
