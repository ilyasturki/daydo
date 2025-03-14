import type { InferInput } from 'valibot'

export type User = InferInput<typeof UserSchema>
export type AuthData = InferInput<typeof AuthSchema>
export type SignInData = InferInput<typeof SignInSchemaClient>
export type SignUpData = InferInput<typeof SignUpSchemaClient>
export type VerificationData = InferInput<typeof VerificationSchema>
