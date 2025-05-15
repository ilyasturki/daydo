import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'url'

const temporalImportPreset = {
    from: 'temporal-polyfill',
    imports: ['Temporal'],
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    ssr: false,
    devtools: {
        enabled: false,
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
            temporalImportPreset,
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
    alias: {
        '#ui': fileURLToPath(new URL('./components/ui', import.meta.url)),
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
            presets: [temporalImportPreset],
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
            'chevron-left': 'iconamoon:arrow-left-2-light',
            'chevron-right': 'iconamoon:arrow-right-2-light',
            'chevron-up': 'iconamoon:arrow-up-2-light',
            'chevron-down': 'iconamoon:arrow-down-2-light',
            check: 'iconamoon:check-light',
            copy: 'iconamoon:copy-light',
            undo: 'iconamoon:do-undo-duotone',
            'arrow-left': 'iconamoon:arrow-left-1',
            info: 'iconamoon:information-circle-light',
            menu: 'iconamoon:menu-burger-horizontal-light',
            close: 'iconamoon:close-light',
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
