<script lang="ts" setup></script>

<template>
    <main
        class="flex w-full flex-col gap-15 rounded-md border-2 bg-gray-200 p-5 shadow-brutal sm:w-md"
    >
        <header class="space-y-2">
            <h1 class="text-3xl font-extrabold">Welcome,</h1>
            <h2 class="font-semibold text-gray-500">Enter your email</h2>
        </header>
        <slot />
    </main>
</template>
