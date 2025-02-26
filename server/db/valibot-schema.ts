import { createInsertSchema, createUpdateSchema } from 'drizzle-valibot'
import * as v from 'valibot'
import { tasks, users } from '@/server/db/schema'

const userSchema = {
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
    ),
}
export const UserInsertSchema = createInsertSchema(users, userSchema)

const PlainDateSchema = v.custom<`${number}-${number}-${number}`>(
    (input) =>
        typeof input === 'string' ? /^\d{4}-\d{2}-\d{2}$/.test(input) : false,
    "The date must be in the format 'YYYY-MM-DD'.",
)
const taskSchema = {
    title: v.string('The title must be a string.'),
    description: v.string('The description must be a string.'),
    date: v.pipe(
        v.string('The date must be a string.'),
        v.nonEmpty('Please enter the date.'),
        PlainDateSchema,
    ),
}

export const TaskInsertSchema = createInsertSchema(tasks, taskSchema)
export const TaskUpdateSchema = createUpdateSchema(
    tasks,
    wrapExactOptional(taskSchema),
)

function wrapExactOptional<
    T extends Record<
        string,
        v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>
    >,
>(
    schema: T,
): {
    [K in keyof T]: ReturnType<typeof v.exactOptional>
} {
    return Object.fromEntries(
        Object.entries(schema).map(([key, value]) => [
            key,
            v.exactOptional(value),
        ]),
    ) as { [K in keyof T]: ReturnType<typeof v.exactOptional> }
}
