export const isAuthenticated = async () => {
    const data = await $fetch('/api/auth/me', {
        headers: useRequestHeaders(['cookie']),
        cache: 'no-cache',
    })
    return data.authenticated || false
}

export function log(...args: any[]) {
    if (process.env.NODE_ENV === 'development') {
        console.log(...args)
    }
}
