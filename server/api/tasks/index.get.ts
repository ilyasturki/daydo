export default defineEventHandler(async (event) => {
    const user = await getCurrentUser(event)

    return await useDB().select().from(tasks).where(eq(tasks.userId, user.id))
})
