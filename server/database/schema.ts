import {
    boolean,
    integer,
    pgEnum,
    pgTable,
    text,
    timestamp,
} from 'drizzle-orm/pg-core'

import { currentDate } from '~~/server/database/db-utils'

export const users = pgTable('users', {
    id: text()
        .primaryKey()
        .$default(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    githubId: integer().unique(),
    googleId: text().unique(),
    hashedPassword: text(),
    isEmailVerified: boolean().notNull().default(false),
    createdAt: timestamp({ mode: 'string', withTimezone: true })
        .notNull()
        .defaultNow(),
    updatedAt: timestamp({ mode: 'string', withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdate(currentDate),
})

export const verificationTokens = pgTable('verification_tokens', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: timestamp({ mode: 'string', withTimezone: true }).notNull(),
})

export const statusEnum = pgEnum('status', ['pending', 'completed'])
export const priorityEnum = pgEnum('priority', [
    'lowest',
    'low',
    'medium',
    'high',
    'highest',
])

export const tasks = pgTable('tasks', {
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
    status: statusEnum().notNull(),
    priority: priorityEnum().notNull().default('medium'),
    createdAt: timestamp({ mode: 'string', withTimezone: true })
        .notNull()
        .defaultNow(),
    updatedAt: timestamp({ mode: 'string', withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdate(currentDate),
})
