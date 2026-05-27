import { migrate } from 'drizzle-orm/better-sqlite3/migrator'

import { database } from '~~/server/database/drizzle'

const logger = createLogger({ tag: 'migrate', level: LogLevels.info })

// Apply pending Drizzle migrations on Nitro startup. The Nix package ships the
// migrations directory and points NUXT_DATABASE_MIGRATIONS_DIR at it; in dev,
// keep using `bun run db:migrate` and leave this env var unset.
export default defineNitroPlugin(() => {
    const migrationsFolder = process.env.NUXT_DATABASE_MIGRATIONS_DIR
    if (!migrationsFolder) {
        logger.info(
            'NUXT_DATABASE_MIGRATIONS_DIR not set, skipping auto-migration',
        )
        return
    }

    logger.info(`Applying migrations from ${migrationsFolder}`)
    migrate(database, { migrationsFolder })
    logger.info('Migrations applied')
})
