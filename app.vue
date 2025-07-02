<script setup lang="ts">
const { language } = useNavigatorLanguage()
const defaultLocale = computed(() => language.value || 'en-US')

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk ? `${titleChunk} - DayDo` : 'DayDo'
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
    description: 'A simple and fast todo app to manage day by day tasks.',
    ogTitle: 'DayDo',
    ogDescription: 'A simple and fast todo app to manage day by day tasks.',
    ogImage: '/desktop.png',
    ogUrl: 'https://daydo.io',
    twitterTitle: 'DayDo',
    twitterDescription:
        'A simple and fast todo app to manage day by day tasks.',
    twitterImage: '/desktop.png',
    twitterCard: 'summary',
})
</script>

<template>
    <ConfigProvider :locale="defaultLocale">
        <div>
            <NuxtRouteAnnouncer />
            <NuxtLayout>
                <TooltipProvider>
                    <NuxtPage />
                </TooltipProvider>
                <UiToast />
            </NuxtLayout>
        </div>
    </ConfigProvider>
</template>
