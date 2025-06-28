import { Temporal } from 'temporal-polyfill'

export const sessionDuration = Temporal.Duration.from({ days: 60 })

export function getUserSessionData(user: User) {
    const { hashedPassword, updatedAt, ...userSession } = user
    return {
        ...userSession,
        hasPassword: !!hashedPassword,
    }
}
