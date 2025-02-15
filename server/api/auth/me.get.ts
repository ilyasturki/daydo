export default defineEventHandler((event) => {
    const session = getCookie(event, 'session')

    if (!session) {
        return { authenticated: false }
    }

    return { authenticated: true }
})
