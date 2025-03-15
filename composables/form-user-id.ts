export const useFormUserId = () => {
    const userId = useSessionStorage<string | undefined>('userId', undefined)
    return userId
}
