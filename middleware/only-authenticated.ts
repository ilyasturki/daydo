export default defineNuxtRouteMiddleware(() => {
    const { loggedIn } = useUserSession()

    if (!loggedIn.value) {
        logger.warn('User is not logged in, redirecting to authentication')
        return navigateTo('/auth')
    }
})
