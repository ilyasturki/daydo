<template>
    <UiButton
        href="/"
        intent="ghost"
        size="lg"
        inner-class="flex items-center gap-3"
    >
        <UiCheckbox
            :model-value="true"
            name="title"
            intent="outline-accent"
            size="xs"
        />
        <div class="text-xl font-bold text-accent-950 dark:text-accent-50">
            Day<span class="text-accent-400">Do</span>
        </div>
    </UiButton>
</template>
