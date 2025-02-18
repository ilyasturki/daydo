import { sql } from 'drizzle-orm'
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { createInsertSchema } from 'drizzle-valibot'
import * as v from 'valibot'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    isEmailVerified: integer({ mode: 'boolean' }).default(false),
    createdAt: integer({ mode: 'timestamp' }).default(sql`(unixepoch())`),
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
    createdAt: integer({ mode: 'timestamp' }).default(sql`(unixepoch())`),
    expiresAt: integer({ mode: 'timestamp' }).notNull(),
})

export const verificationTokens = sqliteTable('verification_tokens', {
    id: integer().primaryKey({ autoIncrement: true }),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: integer({ mode: 'timestamp' }).notNull(),
})

export const tasks = sqliteTable('tasks', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer({ mode: 'timestamp' }).default(sql`(unixepoch())`),
    title: text(),
    description: text(),
    date: text().notNull(), // in the format "2025-02-17"
})
