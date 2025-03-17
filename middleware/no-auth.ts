export default defineNuxtRouteMiddleware(() => {
    const { loggedIn } = useUserSession()

    if (loggedIn.value) {
        logger.warn(
            'User is logged in, no need to authenticate. Redirecting to home',
        )
        return navigateTo('/')
    }
})
