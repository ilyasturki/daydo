import { drizzle } from 'drizzle-orm/d1'

import { createDatabase } from 'db0'
import sqlite from 'db0/connectors/better-sqlite3'
export { sql, eq, and, or } from 'drizzle-orm'
import * as schema from '@/server/database/schema'

export function getSingle<T>(fetched: T[]) {
    return fetched.length > 0 ? fetched[0] : undefined
}

// Initialize the db0 instance with the SQLite connector.
// const db = cloudflareD1({ bindingName: 'DB' })
// const db = createDatabase(
//     cloudflareD1({
//         bindingName: 'DB',
//     }),
// )
// const db = createDatabase(sqlite({}))

const db = createDatabase(sqlite({}))

// Create the drizzle instance based on the db0 connection.
// export const useDB = () => drizzle(db)
export function useDB() {
    return drizzle(db, { schema })
}
