// https://github.com/atinux/nuxt-auth-utils?tab=readme-ov-file#session-management
declare module '#auth-utils' {
    interface User {
        id: string
        email: string
        isEmailVerified: boolean
        hasPassword: boolean
    }

    // interface UserSession {
    //     userId: string
    // }
    // interface SecureSessionData {}
}

export {}
