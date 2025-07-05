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
        'nuxt-auth-utils',
        'reka-ui/nuxt',
        '@vueuse/nuxt',
        '@nuxt/icon',
        '@nuxt/fonts',
        '@formkit/auto-animate/nuxt',
        'nuxt-security',
        '@nuxtjs/seo',
    ],
    // https://nuxt.com/docs/guide/concepts/typescript#type-checking
    typescript: {
        typeCheck: true,
    },
    // Email configuration
    runtimeConfig: {
        resendApiKey: process.env.RESEND_API_KEY,
        databaseUrl: process.env.DATABASE_URL,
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
            // Visual UI Components should contains the prefix + path of the component. This folder is used for styling and animated components.
            {
                path: '~/components/visual-ui',
                prefix: 'VisualUi',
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
            // openAPI: true,
            // sqlite database embedded in the nitro server
            // database: true,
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
        // xssValidator: {
        //     methods: ['GET'],
        // },

        xssValidator: {
            // Allow > and < characters to be sent in API requests.
            // https://github.com/Baroshem/nuxt-security/issues/206
            escapeHtml: false,
        },

        // Shows error : failed to find a valid digest in the 'integrity' attribute
        // https://github.com/Baroshem/nuxt-security/issues/297
        sri: false,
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
            alert: 'base-icons:alert',
            skip: 'base-icons:skip',
            'dots-vertical': 'base-icons:dots-vertical',
            'calendar-today': 'base-icons:calendar-today',
            home: 'base-icons:home',
            tasks: 'base-icons:check-list',
            'sign-out': 'base-icons:sign-out',
            'account-delete': 'base-icons:account-delete',
            loading: 'base-icons:loading',
            github: 'base-icons:github',
            google: 'base-icons:google',
            clock: 'base-icons:clock',
            'arrow-right': 'base-icons:arrow-right',
            start: 'base-icons:start',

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
    // SEO Configuration
    site: {
        url: 'https://daydo.io',
        name: 'DayDo',
        description:
            'A simple, elegant task management app that helps you organize your daily tasks efficiently.',
        defaultLocale: 'en',
    },
    ogImage: {
        enabled: false, // Disable because SSR disabled
    },
    schemaOrg: {
        enabled: false, // Disable because SSR disabled
    },
    robots: {
        groups: [
            {
                userAgent: ['*'],
                allow: ['/'],
                disallow: ['/auth/', '/ui/', '/user', '/local/', '/tasks/'],
            },
        ],
    },
})
