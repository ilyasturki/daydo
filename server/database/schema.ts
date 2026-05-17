import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

import { currentDate } from './db-utils'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$default(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    githubId: integer().unique(),
    googleId: text().unique(),
    hashedPassword: text(),
    isEmailVerified: integer({ mode: 'boolean' }).notNull().default(false),
    createdAt: text()
        .notNull()
        .default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text()
        .notNull()
        .default(sql`CURRENT_TIMESTAMP`)
        .$onUpdate(currentDate),
})

export const verificationTokens = sqliteTable('verification_tokens', {
    id: integer().primaryKey({ autoIncrement: true }),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: text().notNull(),
})

export const tasks = sqliteTable('tasks', {
    id: text()
        .primaryKey()
        .notNull()
        .$default(() => crypto.randomUUID()),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    sortKey: text().notNull(),
    title: text(),
    description: text(),
    date: text().notNull(),
    status: text({ enum: ['pending', 'completed'] }).notNull(),
    priority: text({ enum: ['lowest', 'low', 'medium', 'high', 'highest'] })
        .notNull()
        .default('medium'),
    createdAt: text()
        .notNull()
        .default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text()
        .notNull()
        .default(sql`CURRENT_TIMESTAMP`)
        .$onUpdate(currentDate),
})
