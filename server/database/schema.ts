import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

// drizzle-kit loads this file directly and cannot resolve the `~~` alias.
import { currentDateStr } from '../../shared/utils/sqlite'

const timestamps = {
    createdAt: text().notNull().$defaultFn(currentDateStr),
    updatedAt: text()
        .notNull()
        .$defaultFn(currentDateStr)
        .$onUpdate(currentDateStr),
}

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$default(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    githubId: integer().unique(),
    googleId: text().unique(),
    hashedPassword: text(),
    passwordChangedAt: integer(),
    ...timestamps,
})

export const revokedSessions = sqliteTable('revokedSessions', {
    id: text().primaryKey(),
    revokedAt: integer().notNull(),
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
    ...timestamps,
})
