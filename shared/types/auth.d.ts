// https://github.com/atinux/nuxt-auth-utils?tab=readme-ov-file#session-management
declare module '#auth-utils' {
    interface User {
        id: string
        email: string
        hasPassword: boolean
        createdAt: string
    }

    interface UserSession {
        signedInAt?: number
    }
    interface SecureSessionData {}
}

// eslint-disable-next-line unicorn/require-module-specifiers -- nuxt auth utils requires empty export as seen in https://github.com/atinux/nuxt-auth-utils?tab=readme-ov-file#session-management
export {}
