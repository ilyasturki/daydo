import { createInsertSchema, createUpdateSchema } from 'drizzle-valibot'
import * as v from 'valibot'
import { tasks, users } from '@/server/db/schema'

const UserSchema = {
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
    ),
}
export const UserInsertSchema = createInsertSchema(users, UserSchema)

const TaskSchema = {
    index: v.pipe(v.number(), v.minValue(0), v.integer()),
    title: v.string('The title must be a string.'),
    description: v.string('The description must be a string.'),
    date: v.pipe(
        v.string('The date must be a string.'),
        v.nonEmpty('Please enter the date.'),
        PlainDateSchema,
    ),
    status: v.optional(
        v.pipe(
            v.string(),
            v.union([v.literal('pending'), v.literal('completed')]),
        ),
        'pending',
    ),
}

export const TaskInsertSchema = createInsertSchema(tasks, TaskSchema)
export const TaskUpdateSchema = createUpdateSchema(
    tasks,
    wrapExactOptional(TaskSchema),
)
