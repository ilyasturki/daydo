import {
    createInsertSchema,
    createSelectSchema,
    createUpdateSchema,
} from 'drizzle-valibot'
import * as v from 'valibot'

import { tasks } from '~~/server/database/schema'
import { currentDateStr } from '~~/shared/utils/sqlite'

export const TaskSelectSchema = createSelectSchema(tasks)

export const TaskInsertSchema = createInsertSchema(tasks, {
    id: (s) => v.optional(v.pipe(s, v.uuid()), () => crypto.randomUUID()),
    sortKey: sortKeySchemaFn,
    date: dateSchemaFn,
    createdAt: (s) => v.optional(v.pipe(s, v.isoTimestamp()), currentDateStr),
    updatedAt: (s) => v.optional(v.pipe(s, v.isoTimestamp()), currentDateStr),
})

export const TaskUpdateSchema = createUpdateSchema(tasks, {
    id: (s) => v.pipe(s, v.uuid()),
    sortKey: sortKeySchemaFn,
    date: dateSchemaFn,
    createdAt: (s) => v.pipe(s, v.isoTimestamp()),
    updatedAt: (s) => v.pipe(s, v.isoTimestamp()),
})

export const TaskIDSchema = v.pick(TaskSelectSchema, ['id'])

function sortKeySchemaFn(s: v.StringSchema<undefined>) {
    return v.pipe(
        s,
        v.minLength(1, 'sortKey cannot be empty'),
        // allow letters, digits, and “.” between segments :contentReference[oaicite:2]{index=2}
        v.regex(
            /^[\dA-Za-z]+(?:\.[\dA-Za-z]+)*$/u,
            'sortKey must be alphanumeric segments separated by dots',
        ),
    )
}

function dateSchemaFn(s: v.StringSchema<undefined>) {
    return v.pipe(
        s,
        v.nonEmpty('Please enter the date.'),
        v.isoDate('The date must be in the format "YYYY-MM-DD".'),
    )
}
