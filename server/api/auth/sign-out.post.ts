export default defineEventHandler(async (event) => {
    const sessionId = getCookie(event, 'session')
    if (!sessionId) {
        setResponseStatus(event, 201)
        return { message: 'No session to sign out of' }
    }

    deleteCookie(event, 'session')
    await useDB().delete(sessions).where(eq(sessions.id, sessionId))

    return { message: 'Logged out successfully' }
})
