import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    dialect: 'sqlite',
    schema: './server/db/schema.ts',
    dbCredentials: {
        url: './.data/db.sqlite3',
    },
    casing: 'snake_case',
})
