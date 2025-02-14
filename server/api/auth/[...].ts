import EmailProvider from 'next-auth/providers/email'
import { NuxtAuthHandler } from '#auth'
import { DrizzleAdapter } from '@auth/drizzle-adapter'
import database from '~/server/db/database'

export default NuxtAuthHandler({
    // @ts-expect-error It works, but there's a type conflict between nuxt-auth and next-auth
    adapter: DrizzleAdapter(database),
    // to ensure correct encryption
    secret: process.env.EMAIL_SERVER_HOST,
    providers: [
        // @ts-expect-error You need to use .default here for it to work during SSR. May be fixed via Vite at some point
        EmailProvider.default({
            server: {
                host: process.env.EMAIL_SERVER_HOST,
                port: process.env.EMAIL_SERVER_PORT,
                auth: {
                    user: process.env.EMAIL_SERVER_USER,
                    pass: process.env.EMAIL_SERVER_PASSWORD,
                },
            },
            from: process.env.EMAIL_FROM,
        }),
    ],
})
