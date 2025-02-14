import { sqliteTable, integer, text, primaryKey } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
    id: text()
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull(),
    emailVerified: integer('emailVerified', { mode: 'timestamp_ms' }),
    password: text().notNull(),
})

export const accounts = sqliteTable(
    'account',
    {
        userId: text('userId')
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),
        type: text().notNull(),
        provider: text().notNull(),
        providerAccountId: text('providerAccountId').notNull(),
        refresh_token: text(),
        access_token: text(),
        expires_at: integer(),
        token_type: text(),
        scope: text(),
        id_token: text(),
        session_state: text(),
    },
    (account) => [
        primaryKey({
            columns: [account.provider, account.providerAccountId],
        }),
    ],
)

export const sessions = sqliteTable('session', {
    sessionToken: text('sessionToken').primaryKey(),
    userId: text('userId')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    expires: integer('expires', { mode: 'timestamp_ms' }).notNull(),
})

export const verificationTokens = sqliteTable(
    'verificationToken',
    {
        identifier: text().notNull(),
        token: text().notNull(),
        expires: integer('expires', { mode: 'timestamp_ms' }).notNull(),
    },
    (verificationToken) => [
        primaryKey({
            columns: [verificationToken.identifier, verificationToken.token],
        }),
    ],
)

export const authenticators = sqliteTable(
    'authenticator',
    {
        credentialID: text().notNull().unique(),
        userId: text()
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),
        providerAccountId: text('providerAccountId').notNull(),
        credentialPublicKey: text('credentialPublicKey').notNull(),
        counter: integer().notNull(),
        credentialDeviceType: text('credentialDeviceType').notNull(),
        credentialBackedUp: integer('credentialBackedUp', {
            mode: 'boolean',
        }).notNull(),
        transports: text(),
    },
    (authenticator) => [
        primaryKey({
            columns: [authenticator.userId, authenticator.credentialID],
        }),
    ],
)
