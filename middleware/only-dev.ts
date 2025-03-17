export default defineNuxtRouteMiddleware(() => {
    if (!import.meta.env.DEV) {
        return navigateTo('/')
    }
})
