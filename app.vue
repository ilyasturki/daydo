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
    description:
        'A simple, elegant task management app that helps you organize your daily tasks efficiently. Plan your day, manage your life.',
    ogDescription:
        'A simple, elegant task management app that helps you organize your daily tasks efficiently. Plan your day, manage your life.',
    keywords:
        'task management, productivity, daily tasks, todo app, organization',
    ogImage: '/desktop.png',
    ogUrl: 'https://daydo.io',
    twitterTitle: 'DayDo',
    twitterDescription:
        'A simple, elegant task management app that helps you organize your daily tasks efficiently. Plan your day, manage your life.',
    twitterImage: '/desktop.png',
    twitterCard: 'summary',
    author: 'Ilyas Turki',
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
