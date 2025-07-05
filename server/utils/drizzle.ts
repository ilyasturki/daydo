import { drizzle } from 'drizzle-orm/node-postgres'

import * as schema from '@/server/database/schema'

export { sql, eq, and, or } from 'drizzle-orm'

export function useDB() {
    const config = useRuntimeConfig()
    return drizzle(config.databaseUrl, { schema })
}
