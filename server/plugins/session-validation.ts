import { eq } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { users } from '~~/server/database/schema'
import {
    getUserSessionData,
    sessionDuration,
} from '~~/server/utils/auth/session'

const logger = createLogger({
    tag: 'session-validation',
    level: LogLevels.warn,
})

export default defineNitroPlugin(() => {
    sessionHooks.hook('fetch', async (session, event) => {
        if (session.user === undefined) {
            logger.info('No user session found, skipping validation')
            return
        }

        logger.info(`Validating session for user ${session.user.email}`)
        logger.verbose(`Session data`, session)

        // Verify user still exists in database
        const user = await database.query.users.findFirst({
            where: eq(users.id, session.user.id),
        })

        if (!user) {
            logger.warn(
                `Session validation failed: user ${session.user.email} not found in database`,
            )
            session.user = undefined
            await clearUserSession(event)
            throw createError({
                statusCode: 401,
                statusMessage: 'Session invalid - user not found',
            })
        }

        // Compare session data with database and update if different
        const freshSessionData = getUserSessionData(user)
        if (JSON.stringify(freshSessionData) !== JSON.stringify(session.user)) {
            logger.warn(
                `Session data outdated for user ${session.user.email}, updating`,
            )
            session.user = freshSessionData
            await setUserSession(
                event,
                {
                    user: freshSessionData,
                },
                {
                    maxAge: sessionDuration.total('seconds'),
                },
            )
        }
    })
})
