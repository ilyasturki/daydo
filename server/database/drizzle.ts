// https://db0.unjs.io/integrations/drizzle

import { createDatabase } from 'db0'
import sqlite from 'db0/connectors/better-sqlite3'
import { drizzle } from 'db0/integrations/drizzle'

import type * as schema from './schema'

const db = createDatabase(
    sqlite({
        path: process.env.NUXT_DATABASE_URL,
    }),
)

export const database = drizzle<typeof schema>(db)
