import { pgTable, integer, text, boolean, serial } from 'drizzle-orm/pg-core'
import { Temporal } from 'temporal-polyfill'

function epochMilliseconds() {
    return Temporal.Now.instant().epochMilliseconds
}

export const users = pgTable('users', {
    id: text()
        .primaryKey()
        .$default(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    hashedPassword: text(),
    isEmailVerified: boolean().notNull().default(false),
    createdAt: integer().notNull().$default(epochMilliseconds),
    updatedAt: integer()
        .notNull()
        .$default(epochMilliseconds)
        .$onUpdate(epochMilliseconds),
})

export const sessions = pgTable('sessions', {
    id: text().primaryKey(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer().notNull().$default(epochMilliseconds),
    expiresAt: integer().notNull(),
})

export const verificationTokens = pgTable('verification_tokens', {
    id: serial().primaryKey(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: integer().notNull(),
})

export const tasks = pgTable('tasks', {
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
    priority: text({
        enum: ['lowest', 'low', 'medium', 'high', 'highest'],
    })
        .notNull()
        .default('medium'),
})
