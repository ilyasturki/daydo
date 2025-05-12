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
