export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    return await useDB().select().from(tasks).where(eq(tasks.userId, user.id))
})
