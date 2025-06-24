export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const values = await useDB().query.tasks.findMany({
        where: eq(tasks.userId, user.id),
    })
    const normalizedValues = nullToUndefined(values)

    return normalizedValues
})
