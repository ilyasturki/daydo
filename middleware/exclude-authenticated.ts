export default defineNuxtRouteMiddleware(async () => {
    const { loggedIn } = useUserSession()

    if (loggedIn.value) {
        logger.info(
            'User is logged in, no need to authenticate. Redirecting to tasks',
        )
        return navigateTo(TASKS_URL)
    }
})
