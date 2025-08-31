import { logger } from '~~/shared/utils/logger'

export default defineNuxtRouteMiddleware(async () => {
    if (!import.meta.env.DEV) {
        logger.info(
            'This route is only available in development mode, redirecting to home',
        )
        return await navigateTo(HOME_URL)
    }
})
