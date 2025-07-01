<template>
    <div class="mx-auto flex min-h-screen max-w-3xl flex-col gap-15 p-8">
        <AppHeader />
        <main class="flex-1">
            <article class="prose dark:prose-invert">
                <slot />
            </article>
        </main>
        <AppFooter />
    </div>
</template>
