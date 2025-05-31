import { defineConfig } from 'drizzle-kit'

export default defineConfig({
    dialect: 'sqlite',
    schema: './server/database/schema.ts',
    out: './server/database/migrations',
    // dbCredentials: {
    //     url:,
    // },
    // dbCredentials: {
    //     url: './.data/db.sqlite3',
    // },
    // strict: true,
})
