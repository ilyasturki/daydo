<template>
    <div class="mx-auto flex min-h-screen max-w-3xl flex-col gap-15 p-8">
        <AppHeader />
        <main>
            <slot />
        </main>
        <AppFooter />
    </div>
</template>
