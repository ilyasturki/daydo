export default defineNuxtRouteMiddleware(async (/* to */) => {
    // const isAuth = await isAuthenticated()
    // const authPages = ['/auth', '/verify-email']
    // // If the user is not logged in and trying to access a protected page, redirect to login
    // if (!isAuth && !authPages.includes(to.path)) {
    //     logger.warn('User is not logged in, redirecting to authentification')
    //     return navigateTo('/auth')
    // }
    // // If the user is logged in and trying to access a page that should not be accessed while logged in, redirect to home
    // if (isAuth && authPages.includes(to.path)) {
    //     logger.warn('User is logged in, redirecting to home')
    //     return navigateTo('/')
    // }
})
