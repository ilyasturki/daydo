import { rejectForm } from '~~/server/utils/validate'

export default defineEventHandler(async (event) => {
    rejectForm(event)

    const cleared = await clearUserSession(event)
    if (!cleared) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to clear session',
        })
    }
})
