import { lt } from 'drizzle-orm'

import { database } from '~~/server/database/drizzle'
import { revokedSessions } from '~~/server/database/schema'
import {
    findSessionUser,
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

        const user = findSessionUser(session)

        if (!user) {
            logger.warn(`Session of user ${session.user.email} has ended`)
            session.user = undefined
            return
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

    sessionHooks.hook('clear', async (_data, event) => {
        const { id, user } = await getUserSession(event)
        if (user === undefined) {
            return
        }

        const now = Date.now()
        await database
            .delete(revokedSessions)
            .where(
                lt(
                    revokedSessions.revokedAt,
                    now - sessionDuration.total('milliseconds'),
                ),
            )
        await database
            .insert(revokedSessions)
            .values({ id, revokedAt: now })
            .onConflictDoNothing()
        void useNitroApp().hooks.callHook('session:revoked', user.id)
    })
})
