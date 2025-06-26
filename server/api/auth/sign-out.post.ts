export default defineEventHandler(async (event) => {
    const session = await requireUserSession(event)

    const cleared = await clearUserSession(event)
    if (!cleared) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to clear session',
        })
    }

    await useDB().delete(sessions).where(eq(sessions.id, session.id))
})
