export type OAuthUser = {
    email: string
    isEmailVerified: boolean
    providerIdKey: 'googleId' | 'githubId'
    providerId: string | number
}

export async function updateOrInsertUser({
    email,
    isEmailVerified,
    providerId,
    providerIdKey,
}: OAuthUser) {
    const existingUser = await useDB().query.users.findFirst({
        where: eq(users.email, email),
    })

    if (existingUser !== undefined) {
        // User already exists, update their Google ID and email verification status
        const [updatedUser] = await useDB()
            .update(users)
            .set({
                [providerIdKey]: providerId,
                isEmailVerified:
                    existingUser.isEmailVerified || isEmailVerified,
            })
            .where(eq(users.id, existingUser.id))
            .returning()

        return updatedUser
    }

    const [insertedUser] = await useDB()
        .insert(users)
        .values({
            email: email,
            [providerIdKey]: providerId,
            isEmailVerified: isEmailVerified,
        })
        .returning()

    return insertedUser
}
