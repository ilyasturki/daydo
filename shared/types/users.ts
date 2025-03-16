import type { InferInput } from 'valibot'

export type User = InferInput<typeof UserSchema>
export type AuthData = InferInput<typeof AuthSchema>
export type SignInData = InferInput<typeof SignInSchema>
export type SignUpData = InferInput<typeof SignUpSchema>
export type VerificationData = InferInput<typeof VerificationSchema>
