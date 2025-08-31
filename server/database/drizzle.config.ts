import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    dialect: 'postgresql',
    schema: './server/database/schema.ts',
    out: './server/database/migrations',
    strict: true,
    dbCredentials: {
        // eslint-disable-next-line ts/no-non-null-assertion, node/no-process-env, node/prefer-global/process
        url: process.env.DATABASE_URL!,
    },
})
