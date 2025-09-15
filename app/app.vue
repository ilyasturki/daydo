<script setup lang="ts">
import { ConfigProvider, TooltipProvider } from 'reka-ui'
import { useNavigatorLanguage } from '@vueuse/core'

import { DevOnly, NuxtLayout, NuxtPage, NuxtRouteAnnouncer } from '#components'
import ColorSchemeToggle from '~/components/color-scheme-toggle.vue'
import ToastGlobal from '~/components/ui/toast/toast-global.vue'
import { appName, description, keywords } from '~/utils/app-info'

const { language } = useNavigatorLanguage()
const defaultLocale = computed(() => language.value || 'en-US')

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk ? `${titleChunk} - ${appName}` : appName
    },
    htmlAttrs: {
        lang: 'en',
    },
    link: [
        {
            rel: 'icon',
            type: 'image/svg+xml',
            href: '/favicon-dark.svg',
            media: '(prefers-color-scheme: dark)',
        },
        {
            rel: 'icon',
            type: 'image/svg+xml',
            href: '/favicon-light.svg',
            media: '(prefers-color-scheme: light)',
        },
    ],
})

useSeoMeta({
    description,
    ogDescription: description,
    keywords: keywords.join(', '),
    ogImage: '/desktop.png',
    ogUrl: 'https://daydo.io',
    twitterTitle: appName,
    twitterDescription: description,
    twitterImage: '/desktop.png',
    twitterCard: 'summary',
    author: 'Ilyas Turki',
})
</script>

<template>
    <ConfigProvider :locale="defaultLocale">
        <NuxtRouteAnnouncer />
        <NuxtLayout>
            <TooltipProvider>
                <div :vaul-drawer-wrapper="true">
                    <NuxtPage />
                </div>
                <DevOnly>
                    <ColorSchemeToggle
                        :disable-auto="true"
                        size="sm"
                        class="fixed right-2 bottom-2 z-10 drop-shadow-lg"
                    />
                </DevOnly>
                <ToastGlobal />
            </TooltipProvider>
        </NuxtLayout>
    </ConfigProvider>
</template>
