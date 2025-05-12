export default defineEventHandler(async (event) => {
    const session = await getActiveSession(event)
    return { authenticated: !!session }
})
