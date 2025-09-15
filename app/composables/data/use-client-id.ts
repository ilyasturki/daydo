import { useSessionStorage } from '@vueuse/core'

export function useClientId() {
    const clientId = useSessionStorage('clientId', crypto.randomUUID())
    return clientId
}
