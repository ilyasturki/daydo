import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    hashedPassword: text(),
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
    id: text().primaryKey().notNull(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer().notNull(),
    index: integer().notNull(),
    title: text(),
    description: text(),
    date: text().notNull(),
    status: text().notNull(),
})
