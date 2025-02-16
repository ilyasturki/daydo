import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    isEmailVerified: integer({ mode: 'boolean' }).default(false),
    passwordHash: text(),
    createdAt: integer().default(Date.now()),
})

export const sessions = sqliteTable('sessions', {
    id: text().primaryKey(),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    createdAt: integer().default(Date.now()),
    expiresAt: integer(),
})

export const verificationTokens = sqliteTable('verification_tokens', {
    id: integer().primaryKey({ autoIncrement: true }),
    userId: text()
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text().notNull().unique(),
    expiresAt: integer().notNull(),
})
