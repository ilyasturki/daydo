export const isAuthenticated = async () => {
    const data = await $fetch('/api/auth/me', {
        headers: useRequestHeaders(['cookie']),
    })
    return data.authenticated || false
}
