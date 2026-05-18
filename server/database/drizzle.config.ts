import { defineConfig } from 'drizzle-kit'

const databasePath = process.env.NUXT_DATABASE_URL
if (!databasePath) {
    throw new Error('NUXT_DATABASE_URL environment variable is not set')
}

export default defineConfig({
    dialect: 'sqlite',
    schema: './server/database/schema.ts',
    out: './server/database/migrations',
    strict: true,
    dbCredentials: {
        url: databasePath,
    },
})
