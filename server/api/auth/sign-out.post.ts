export default defineEventHandler(async (event) => {
    const cleared = await clearUserSession(event)
    if (!cleared) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to clear session',
        })
    }
})
