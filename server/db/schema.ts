import { sql } from 'drizzle-orm'
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    isEmailVerified: integer({ mode: 'boolean' }).default(false),
    createdAt: integer().default(sql`(unixepoch())`),
})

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
    index: integer().notNull(),
    title: text(),
    description: text(),
    date: text().notNull(), // in the format "2025-02-17" (YYYY-MM-DD)
    status: text({ enum: ['pending', 'completed'] }).default('pending'),
})
