import { logger } from '~~/shared/utils/logger'

export default defineNuxtRouteMiddleware(async () => {
    const { loggedIn } = useUserSession()

    if (loggedIn.value) {
        logger.trace(
            'User is logged in, no need to authenticate. Redirecting to tasks',
        )
        return await navigateTo(TASKS_ROUTE)
    }
})
