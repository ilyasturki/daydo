export const useRequiredUser = () => {
    const { user } = useUserSession()

    const requiredUser = computed(() => {
        if (!user.value) {
            throw createError({
                statusCode: 401,
                statusMessage: 'Authorization required. User is not signed in.',
                fatal: true,
            })
        }

        return user.value
    })

    watch(user, () => {
        logger.debug('User changed', user.value)
    })

    return requiredUser
}
