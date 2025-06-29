<template>
    <div class="flex items-center gap-2">
        <UiCheckbox
            :model-value="true"
            name="title"
            intent="outline-accent"
            size="xs"
            class="-translate-y-[1px]"
        />
        <div class="text-xl font-bold text-accent-950 dark:text-accent-50">
            Day<span class="text-accent-500">Do</span>
        </div>
    </div>
</template>
