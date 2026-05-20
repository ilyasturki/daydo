import type { InferInput, InferOutput } from 'valibot'

import type {
    ChangePasswordSchema,
    CreatePasswordSchema,
    DrizzleUserSchema,
    SignInSchema,
} from '~~/shared/utils/valibot/user-schema'

export type User = InferOutput<typeof DrizzleUserSchema>
export type SignInData = InferInput<typeof SignInSchema>
export type CreatePasswordData = InferInput<typeof CreatePasswordSchema>
export type ChangePasswordData = InferInput<typeof ChangePasswordSchema>
