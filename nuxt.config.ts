// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    devtools: {
        enabled: true,
    },
    // ssr: true,
    modules: ['@vueuse/nuxt', '@sidebase/nuxt-auth'],
    nitro: {
        experimental: {
            // sqlite database embedded in the nitro server
            database: true,
        },
    },
    auth: {
        provider: {
            type: 'authjs',
            defaultProvider: 'email',
        },
        // baseURL: `http://localhost:3000`,
    },
})
