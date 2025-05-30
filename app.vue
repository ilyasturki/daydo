<script setup lang="ts">
const { language } = useNavigatorLanguage()
const defaultLocale = computed(() => language.value || 'en-US')

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk ? `${titleChunk} - ToDoo` : 'ToDoo'
    },
    htmlAttrs: {
        lang: 'en',
    },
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
            </NuxtLayout>
        </div>
    </ConfigProvider>
</template>
