export default defineNuxtRouteMiddleware(() => {
    const { loggedIn } = useUserSession()

    if (!loggedIn.value) {
        logger.info('User is not logged in, redirecting to authentication')
        return navigateTo(AUTH_URL)
    }
})
