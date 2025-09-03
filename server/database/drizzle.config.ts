import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    dialect: 'postgresql',
    schema: './server/database/schema.ts',
    out: './server/database/migrations',
    strict: true,
    dbCredentials: {
        // eslint-disable-next-line ts/no-non-null-assertion
        url: process.env.DATABASE_URL!,
    },
})
