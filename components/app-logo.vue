<template>
    <div class="flex items-center gap-2">
        <UiCheckbox
            :model-value="true"
            name="title"
            intent="primary"
            size="xs"
            class="-translate-y-[1px]"
        />
        <div class="text-primary-950 dark:text-primary-50 text-xl font-bold">
            Day<span class="text-primary-700">Do</span>
        </div>
    </div>
</template>
