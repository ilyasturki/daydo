import { logger } from '~~/shared/utils/logger'

export default defineNuxtRouteMiddleware(async () => {
    const { loggedIn } = useUserSession()

    if (!loggedIn.value) {
        logger.info('User is not logged in, redirecting to authentication')
        return await navigateTo(AUTH_ROUTE)
    }
})
