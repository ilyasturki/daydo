import type { InferInput, InferOutput } from 'valibot'

import type {
    AuthSchema,
    CreatePasswordSchema,
    DrizzleUserSchema,
    SignInSchema,
    VerificationSchema,
} from '~~/shared/utils/valibot/user-schema'

export type User = InferOutput<typeof DrizzleUserSchema>
export type AuthData = InferInput<typeof AuthSchema>
export type SignInData = InferInput<typeof SignInSchema>
export type CreatePasswordData = InferInput<typeof CreatePasswordSchema>
export type VerificationData = InferInput<typeof VerificationSchema>
