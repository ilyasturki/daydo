import { sqliteTable, integer, text, numeric } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
    id: integer().primaryKey({ autoIncrement: true }),
    email: text().notNull(),
    password: text().notNull(),
})
