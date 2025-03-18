import tailwindcss from '@tailwindcss/vite'

const temporalImportPreset = {
    from: 'temporal-polyfill',
    imports: ['Temporal'],
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    devtools: {
        enabled: true,
    },
    ssr: false,
    modules: [
        '@pinia/nuxt',
        'reka-ui/nuxt',
        '@vueuse/nuxt',
        '@nuxt/fonts',
        '@nuxt/icon',
        'nuxt-auth-utils',
        'nuxt-security',
        '@formkit/auto-animate/nuxt',
    ],
    imports: {
        dirs: ['types', 'shared/types', 'shared/utils', 'shared/valibot'],
        presets: [temporalImportPreset],
    },
    runtimeConfig: {
        smtpUser: 'resend',
        smtpPassword: '',
        smtpHost: 'smtp.resend.com',
        smtpFrom: 'auth@notify.dailine.app',
    },
    // TailwindCSS v4
    css: ['@/assets/css/main.css'],
    nitro: {
        experimental: {
            // sqlite database embedded in the nitro server
            database: true,
        },
        imports: {
            dirs: [
                'server/types',
                'server/database',
                'shared/types',
                'shared/utils',
                'shared/valibot',
            ],
            presets: [temporalImportPreset],
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
    security: {
        headers: {
            contentSecurityPolicy: {
                // Firefox removes fallback
                'script-src': ["'strict-dynamic'", "'nonce-{{nonce}}'"],
            },
        },
    },
    icon: {
        provider: 'server',
        componentName: 'NuxtIcon',
        customCollections: [
            {
                prefix: 'base-icon',
                dir: './assets/icons',
            },
        ],
    },
    fonts: {
        experimental: {
            // Required for TailwindCSS v4. You can enable support for processing CSS variables for font family names. This may have a performance impact.
            // https://fonts.nuxt.com/get-started/configuration#experimental
            processCSSVariables: true,
        },
    },
})
