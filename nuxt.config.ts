import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    devtools: {
        enabled: true,
    },
    // ssr: false,
    modules: ['@vueuse/nuxt', '@pinia/nuxt'],
    css: ['~/assets/css/main.css'],
    nitro: {
        experimental: {
            // sqlite database embedded in the nitro server
            database: true,
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
})
