import { drizzle } from 'drizzle-orm/node-postgres'

import * as schema from '~~/server/database/schema'

export function useDB() {
    const config = useRuntimeConfig()
    return drizzle(config.databaseUrl, { schema })
}
