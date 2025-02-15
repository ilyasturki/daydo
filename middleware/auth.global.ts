export default defineNuxtRouteMiddleware(async (to) => {
    const isAuth = await isAuthenticated()

    // If the user is not logged in and trying to access a protected page, redirect to login
    if (!isAuth && to.path !== '/sign-in') {
        console.info('User is not logged in, redirecting to sign-in')
        return navigateTo('/sign-in')
    }

    // If the user is logged in and trying to access a page that should not be accessed while logged in, redirect to home
    if (isAuth && to.meta.redirectIfAuth && to.path !== '/') {
        console.info('User is logged in, redirecting to home')
        return navigateTo('/')
    }
})
