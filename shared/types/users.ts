import type { InferInput } from 'valibot'
import type {
    AuthSchema,
    SignInSchema,
    UserSchema,
    VerificationSchema,
} from '../valibot/user-schema'

export type User = InferInput<typeof UserSchema>
export type AuthData = InferInput<typeof AuthSchema>
export type SignInData = InferInput<typeof SignInSchema>
export type VerificationData = InferInput<typeof VerificationSchema>
