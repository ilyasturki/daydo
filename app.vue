<script setup lang="ts">
const { language } = useNavigatorLanguage()
const defaultLocale = computed(() => language.value || 'en-US')

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk ? `${titleChunk} - Daydo` : 'Daydo'
    },
    htmlAttrs: {
        lang: 'en',
    },
})
</script>

<template>
    <ConfigProvider :locale="defaultLocale">
        <NuxtRouteAnnouncer />
        <NuxtLayout>
            <TooltipProvider>
                <NuxtPage />
            </TooltipProvider>
        </NuxtLayout>
    </ConfigProvider>
</template>
