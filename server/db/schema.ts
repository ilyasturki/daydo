import { sql } from 'drizzle-orm'
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { createInsertSchema, createUpdateSchema } from 'drizzle-valibot'
import * as v from 'valibot'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    isEmailVerified: integer({ mode: 'boolean' }).default(false),
    createdAt: integer().default(sql`(unixepoch())`),
})

const userSchema = {
    email: v.pipe(
        v.string('Your email must be a string.'),
        v.nonEmpty('Please enter your email.'),
        v.email('The email address is badly formatted.'),
    ),
}
export const UserInsertSchema = createInsertSchema(users, userSchema)

export const sessions = sqliteTable('sessions', {
    id: text().primaryKey(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer().default(sql`(unixepoch())`),
    expiresAt: integer().notNull(),
})

export const verificationTokens = sqliteTable('verification_tokens', {
    id: integer().primaryKey({ autoIncrement: true }),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: integer().notNull(),
})

export const tasks = sqliteTable('tasks', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer().default(sql`(unixepoch())`),
    title: text(),
    description: text(),
    date: text().notNull(), // in the format "2025-02-17" (YYYY-MM-DD)
})

const plainDateSchema = v.custom<`${number}-${number}-${number}`>(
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
        plainDateSchema,
    ),
}

function wrapExactOptional<T extends Record<string, any>>(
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

export const TaskInsertSchema = createInsertSchema(tasks, taskSchema)
export const TaskUpdateSchema = createUpdateSchema(
    tasks,
    wrapExactOptional(taskSchema),
)
