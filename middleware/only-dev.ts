export default defineNuxtRouteMiddleware(() => {
    if (!import.meta.env.DEV) {
        logger.warn(
            'This route is only available in development mode, redirecting to home',
        )
        return navigateTo('/')
    }
})
