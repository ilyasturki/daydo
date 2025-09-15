import tailwindcss from '@tailwindcss/vite'

import iconAliases from './app/config/icon-aliases'
import { appAutoImport, serverAutoImport } from './config/auto-import'

export default defineNuxtConfig({
    compatibilityDate: '2024-09-19',
    ssr: false,
    devtools: {
        enabled: true,
        telemetry: false,
        timeline: {
            enabled: true,
        },
    },
    modules: [
        'reka-ui/nuxt',
        '@nuxt/icon',
        '@nuxt/fonts',
        '@vueuse/nuxt',
        'nuxt-auth-utils',
        'nuxt-security',
        '@nuxtjs/seo',
        '@nuxt/test-utils/module',
        '@formkit/auto-animate/nuxt',
    ],

    runtimeConfig: {
        resendApiKey: process.env.RESEND_API_KEY,
        databaseUrl: process.env.DATABASE_URL,
    },

    typescript: {
        typeCheck: true,
        // Enable type checking for test files
        tsConfig: {
            include: ['../tests/**/*'],
        },
    },

    // Tailwind CSS
    css: ['./app/assets/css/main.css'],
    vite: { plugins: [tailwindcss()] },

    // Disable automatic imports
    imports: {
        scan: false,
        imports: appAutoImport,
    },
    components: false,
    reka: {
        components: false,
    },
    vueuse: {
        autoImports: false,
    },

    nitro: {
        imports: {
            imports: serverAutoImport,
        },
        // Minimize total network bytes
        compressPublicAssets: {
            gzip: true,
            brotli: true,
        },
    },

    // Remove example pages in production
    ignore:
        process.env.NODE_ENV === 'production' ?
            ['app/pages/ui/*.vue', 'app/components/examples/**/*.vue']
        :   undefined,

    router: {
        options: {
            scrollBehaviorType: 'smooth',
        },
    },

    icon: {
        provider: 'server',
        componentName: 'NuxtIcon',
        aliases: iconAliases,
        customCollections: [
            {
                prefix: 'daydo',
                dir: './app/assets/icons',
            },
        ],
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
        xssValidator: {
            // Allow > and < characters to be sent in API requests.
            // https://github.com/Baroshem/nuxt-security/issues/206
            escapeHtml: false,
        },

        // Shows error : failed to find a valid digest in the 'integrity' attribute
        // https://github.com/Baroshem/nuxt-security/issues/297
        sri: false,
    },

    // SEO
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
                disallow: [
                    '/auth/',
                    '/ui/',
                    '/preferences',
                    '/local/',
                    '/tasks/',
                ],
            },
        ],
    },
})
