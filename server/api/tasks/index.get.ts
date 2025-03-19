export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    const values = await useDB()
        .select()
        .from(tasks)
        .where(eq(tasks.userId, user.id))

    const taskSelect: TaskSelect[] = values.map((task) => {
        return {
            ...task,
            title: task.title ?? undefined,
            description: task.description ?? undefined,
        }
    })

    return taskSelect
})
