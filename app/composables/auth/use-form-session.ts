import { useSessionStorage } from '@vueuse/core'

import { logger } from '~~/shared/utils/logger'

export function useFormSession() {
    const email = useSessionStorage<string | undefined>('form-email', undefined)
    const shouldResetPassword = useSessionStorage<boolean>(
        'form-should-reset-password',
        false,
    )
    return { email, shouldResetPassword }
}

export async function useRequiredFormSession() {
    const formSession = useFormSession()

    if (formSession.email.value !== undefined) {
        return formSession
    }

    const { path } = useRoute()
    if (path === AUTH_ROUTE) {
        logger.error(
            `Can't redirect to ${AUTH_ROUTE} page. Already in ${AUTH_ROUTE} page`,
        )
        return formSession
    }

    await navigateTo(AUTH_ROUTE)
    return formSession
}
