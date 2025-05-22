import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { Temporal } from 'temporal-polyfill'
// For drizzle-kit studio command
// import { sql } from 'drizzle-orm'

function epochMilliseconds() {
    return Temporal.Now.instant().epochMilliseconds
}

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$default(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    hashedPassword: text(),
    isEmailVerified: integer({ mode: 'boolean' }).notNull().default(false),
    createdAt: integer().notNull().$default(epochMilliseconds),
    updatedAt: integer()
        .notNull()
        .$default(epochMilliseconds)
        .$onUpdate(epochMilliseconds),
})

export const sessions = sqliteTable('sessions', {
    id: text().primaryKey(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer().notNull().$default(epochMilliseconds),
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
    createdAt: integer().notNull().$default(epochMilliseconds),
    updatedAt: integer()
        .notNull()
        .$default(epochMilliseconds)
        .$onUpdate(epochMilliseconds),
    sortKey: text().notNull(),
    title: text(),
    description: text(),
    date: text().notNull(),
    status: text({ enum: ['pending', 'completed'] }).notNull(),
})
