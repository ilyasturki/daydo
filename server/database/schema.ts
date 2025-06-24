import {
    pgTable,
    text,
    integer,
    boolean,
    timestamp,
    pgEnum,
} from 'drizzle-orm/pg-core'
import { Temporal } from 'temporal-polyfill'

function currentDate() {
    const instant = Temporal.Now.instant()
    return new Date(instant.epochMilliseconds)
}

export const users = pgTable('users', {
    id: text()
        .primaryKey()
        .$default(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    hashedPassword: text(),
    isEmailVerified: boolean().notNull().default(false),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdate(currentDate),
})

export const sessions = pgTable('sessions', {
    id: text().primaryKey(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
})

export const verificationTokens = pgTable('verification_tokens', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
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
    id: text().primaryKey().notNull(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdate(currentDate),
    sortKey: text().notNull(),
    title: text(),
    description: text(),
    date: text().notNull(),
    status: statusEnum().notNull(),
    priority: priorityEnum().notNull().default('medium'),
})
