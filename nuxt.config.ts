import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-09-19',
    ssr: false,
    devtools: {
        enabled: false,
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
    // Email configuration
    runtimeConfig: {
        smtpFrom: process.env.NUXT_SMTP_FROM || 'auth@notify.todoo.day',
        resendApiKey: process.env.NUXT_RESEND_API_KEY,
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
            websocket: true,
            // Used in nuxthub
            openAPI: true,
            // sqlite database embedded in the nitro server
            database: true,
        },

        // // https://nitro.build/deploy/providers/cloudflare#cloudflare-workers
        // preset: 'cloudflare_pages',
        // preset: 'cloudflare_module',
        // cloudflare: {
        //     deployConfig: true,
        //     nodeCompat: true,
        // },
        // // https://nuxt.com/deploy/cloudflare#route-matching
        // prerender: {
        //     autoSubfolderIndex: false,
        // },
    },
    hub: {
        workers: true,
        database: true,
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
        // Can't enable xssValidator for POST request because of socket.io
        // See following github issue : https://github.com/Baroshem/nuxt-security/issues/472
        xssValidator: {
            methods: ['GET'],
        },
    },
    icon: {
        provider: 'server',
        componentName: 'NuxtIcon',
        aliases: {
            'chevron-left': 'base-icons:chevron-left',
            'chevron-right': 'base-icons:chevron-right',
            plus: 'base-icons:plus',
            cancel: 'base-icons:cancel',
            account: 'base-icons:account',
            trash: 'base-icons:trash',
            calendar: 'base-icons:calendar',
            alert: 'line-md:alert-circle-loop',
            skip: 'line-md:chevron-small-triple-right',
            'dots-vertical': 'mdi:dots-vertical',

            // Required Icons
            'chevron-up': 'base-icons:chevron-up',
            'chevron-down': 'base-icons:chevron-down',
            check: 'base-icons:check',
            close: 'base-icons:close',
            // UI Page icons
            menu: 'base-icons:menu',
            undo: 'base-icons:undo',
        },
        // Custom SVG icons added
        customCollections: [
            {
                prefix: 'base-icons',
                dir: './assets/icons',
            },
        ],
    },
    fonts: {
        // You can enable support for processing CSS variables for font family names.
        processCSSVariables: true,
    },
})
