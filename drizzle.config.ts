import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    dialect: 'postgresql',
    schema: './server/database/schema.ts',
    out: './server/database/migrations',
    dbCredentials: {
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        url: process.env.DATABASE_URL!,
    },
    strict: true,
})
