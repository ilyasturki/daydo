import type { InferInput } from 'valibot'

export type User = InferInput<typeof UserSchema>
export type AuthData = InferInput<typeof AuthSchema>
export type SignInData = InferInput<typeof SignInSchema>
export type CreatePasswordData = InferInput<typeof CreatePasswordSchema>
export type VerificationData = InferInput<typeof VerificationSchema>
