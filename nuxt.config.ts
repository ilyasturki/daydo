import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    ssr: false,
    devtools: {
        enabled: true,
        telemetry: false,
        timeline: {
            enabled: true,
        },
    },
    modules: [
        '@pinia/nuxt',
        'reka-ui/nuxt',
        '@vueuse/nuxt',
        '@nuxt/fonts',
        '@nuxt/icon',
        'nuxt-auth-utils',
        'nuxt-security',
        '@formkit/auto-animate/nuxt',
        '@nuxthub/core',
    ],
    // https://nuxt.com/docs/guide/concepts/typescript#type-checking
    typescript: {
        typeCheck: true,
    },
    runtimeConfig: {
        smtpUser: 'resend',
        smtpPassword: '',
        smtpHost: 'smtp.resend.com',
        smtpFrom: 'auth@notify.dailine.app',
    },
    imports: {
        dirs: ['types', 'shared/types', 'shared/utils', 'shared/valibot'],
        presets: [
            {
                from: 'vue',
                imports: ['HTMLAttributes'],
                type: true,
            },
        ],
    },
    components: {
        dirs: [
            // Auto import components in ~/components
            {
                path: '~/components',
            },
            // UI Components should contains the prefix + name of the component only. No folder name.
            {
                path: '~/components/ui',
                prefix: 'Ui',
                pathPrefix: false,
            },
            // Disable auto import for examples directory
            {
                path: '~/components/examples',
                global: false,
            },
        ],
    },
    // TailwindCSS v4
    css: ['@/assets/css/main.css'],
    nitro: {
        imports: {
            dirs: [
                'server/types',
                'server/database',

                // Shared directory auto import. Will be default in Nuxt 4.
                'shared/types',
                'shared/utils',
                'shared/valibot',
            ],
        },
        experimental: {
            // sqlite database embedded in the nitro server
            database: true,
        },
    },
    vite: {
        plugins: [tailwindcss()],
        server: {
            // Does not change automatically the focus to my browser
            open: false,
        },
    },
    router: {
        options: {
            scrollBehaviorType: 'smooth',
        },
    },
    hub: {
        database: true,
    },
    security: {
        headers: {
            contentSecurityPolicy: {
                // Firefox removes fallback
                'script-src': [
                    "'strict-dynamic'",
                    "'nonce-{{nonce}}'",
                    // "'unsafe-eval'",
                ],
            },
        },
    },
    icon: {
        provider: 'server',
        componentName: 'NuxtIcon',
        aliases: {
            'chevron-left': 'base-icon:chevron-left',
            'chevron-right': 'base-icon:chevron-right',
            plus: 'base-icon:plus',
            cancel: 'base-icon:cancel',
            account: 'base-icon:account',
            trash: 'base-icon:trash',
            calendar: 'base-icon:calendar',

            // Required Icons
            'chevron-up': 'base-icon:chevron-up',
            'chevron-down': 'base-icon:chevron-down',
            check: 'base-icon:check',
            close: 'base-icon:close',
            // UI Page icons
            menu: 'base-icon:menu',
            undo: 'base-icon:undo',
        },
        // Custom SVG icons added
        customCollections: [
            {
                prefix: 'base-icon',
                dir: './assets/icons',
            },
        ],
    },
    fonts: {
        // You can enable support for processing CSS variables for font family names.
        processCSSVariables: true,
    },
})
