export const useFormSession = () => {
    const email = useSessionStorage<string | undefined>('form-email', undefined)
    const shouldResetPassword = useSessionStorage<boolean>(
        'form-should-reset-password',
        false,
    )
    return { email, shouldResetPassword }
}

export const useRequiredFormSession = () => {
    const formSession = useFormSession()

    if (formSession.email.value !== undefined) {
        return formSession
    }

    const { path } = useRoute()
    if (path === '/auth') {
        logger.error("Can't redirect to /auth page. Already in /auth page")
        return formSession
    }

    navigateTo('/auth')

    return formSession
}
