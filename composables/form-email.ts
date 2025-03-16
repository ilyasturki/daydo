export const useFormEmail = () => {
    const email = useSessionStorage<string | undefined>('form-email', undefined)
    return email
}
