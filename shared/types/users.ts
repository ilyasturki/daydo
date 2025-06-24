import type { InferInput, InferOutput } from 'valibot'

export type User = InferOutput<typeof UserSchema>
export type AuthData = InferInput<typeof AuthSchema>
export type SignInData = InferInput<typeof SignInSchema>
export type CreatePasswordData = InferInput<typeof CreatePasswordSchema>
export type VerificationData = InferInput<typeof VerificationSchema>
