import { drizzle } from 'drizzle-orm/node-postgres'

import * as schema from '~~/server/database/schema'

const config = useRuntimeConfig()
export const database = drizzle(config.databaseUrl, { schema })
