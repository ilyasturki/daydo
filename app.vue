<script setup lang="ts">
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
    <ConfigProvider>
        <NuxtRouteAnnouncer />
        <NuxtLayout>
            <TooltipProvider>
                <NuxtPage />
            </TooltipProvider>
        </NuxtLayout>
    </ConfigProvider>
</template>
