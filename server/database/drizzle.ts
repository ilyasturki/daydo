import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'

import * as schema from './schema'

const databasePath = process.env.NUXT_DATABASE_URL
if (!databasePath) {
    throw new Error('NUXT_DATABASE_URL environment variable is not set')
}

const sqlite = new Database(databasePath)
sqlite.pragma('journal_mode = WAL')
sqlite.pragma('synchronous = NORMAL')
sqlite.pragma('foreign_keys = ON')

export const database = drizzle(sqlite, { schema })
