import { drizzle } from 'drizzle-orm/node-postgres'
export { sql, eq, and, or } from 'drizzle-orm'
import * as schema from '@/server/database/schema'

export function getSingle<T>(fetched: T[]) {
    return fetched.length > 0 ? fetched[0] : undefined
}

export function useDB() {
    const config = useRuntimeConfig()
    return drizzle(config.databaseUrl, { schema })
}
