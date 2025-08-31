import { Temporal } from 'temporal-polyfill'

import type { User as UserAuth } from '#auth-utils'
import type { User } from '~~/shared/types/database/user'

export const sessionDuration = Temporal.Duration.from({ days: 60 })

export function getUserSessionData(user: User): UserAuth {
    return {
        id: user.id,
        email: user.email,
        hasPassword: Boolean(user.hashedPassword),
        createdAt: user.createdAt,
    }
}
