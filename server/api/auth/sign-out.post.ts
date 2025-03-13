export default defineEventHandler(async (event) => {
    const session = await getUserSession(event)

    if (!session.id) {
        setResponseStatus(event, 201)
        return { message: 'No session to sign out of' }
    }

    const cleared = await clearUserSession(event)
    if (!cleared) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to clear session',
        })
    }
    await useDB().delete(sessions).where(eq(sessions.id, session.id))

    return { message: 'Logged out successfully' }
})
