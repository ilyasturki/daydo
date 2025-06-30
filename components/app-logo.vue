<template>
    <div class="flex items-center gap-2">
        <UiCheckbox
            :model-value="true"
            name="title"
            intent="primary"
            size="xs"
            class="-translate-y-[1px]"
            @click.prevent
        />
        <div class="text-xl font-bold text-foreground">
            Day<span class="text-primary-foreground">Do</span>
        </div>
    </div>
</template>
