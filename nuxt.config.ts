import tailwindcss from '@tailwindcss/vite'
import { capitalCase } from 'change-case'

import iconAliases from './app/config/icon-aliases'
import { appAutoImport, serverAutoImport } from './config/auto-import'
import { description, name } from './package.json'

export default defineNuxtConfig({
    compatibilityDate: '2026-04-29',

    ssr: true,
    // SSR is only desired for the public landing page (`/`). Every other
    // route (auth, tasks, preferences, showcase, local sandbox, legal pages)
    // is rendered client-side.
    routeRules: {
        '/**': { ssr: false },
        '/': { ssr: true },
    },

    devtools: {
        enabled: true,
        telemetry: false,
        timeline: { enabled: true },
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
    },

    typescript: {
        // Type-checking runs via `bun run typecheck` (vue-tsc), not the dev
        // server, to keep HMR fast.
        tsConfig: {
            include: ['../tests/**/*'],
        },
    },

    css: ['./app/assets/css/main.css'],
    vite: { plugins: [tailwindcss()] },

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
        compressPublicAssets: {
            gzip: true,
            brotli: true,
        },
    },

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
                    ...(process.env.NODE_ENV === 'production' ?
                        []
                    :   ["'unsafe-eval'"]),
                ],
                'upgrade-insecure-requests':
                    process.env.NODE_ENV === 'production',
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
        url: process.env.NUXT_SITE_URL || 'https://daydo.io',
        name: capitalCase(name),
        description,
        defaultLocale: 'en',
    },
    sitemap: { zeroRuntime: true },
    // Only the landing page is SSR — disable OG image and schema-org which
    // need SSR everywhere they appear.
    ogImage: { enabled: false },
    schemaOrg: { enabled: false },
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
