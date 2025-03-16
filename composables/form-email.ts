export const useFormEmail = () => {
    const email = useSessionStorage<string | undefined>('form-email', undefined)
    return email
}

export const useRequiredFormEmail = () => {
    const email = useFormEmail()

    if (email.value !== undefined) {
        return email
    }

    const { path } = useRoute()
    if (path === '/auth') {
        logger.error("Can't redirect to /auth page. Already in /auth page")
        return
    }

    navigateTo('/auth')
}
