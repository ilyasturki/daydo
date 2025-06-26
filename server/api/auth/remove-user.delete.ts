export default defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)

    $fetch('/api/auth/sign-out', {
        method: 'POST',
    })

    const db = useDB()
    await db.delete(users).where(eq(users.id, user.id))
})
