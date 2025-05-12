<script setup lang="ts">
const isChecked = ref(false)
</script>

<template>
    <div class="flex items-center gap-2">
        <UiCheckbox
            v-model="isChecked"
            name="default-checkbox"
        />
        <span>Default Checkbox</span>
    </div>

    <div class="flex items-center gap-2">
        <UiCheckbox
            v-model="isChecked"
            name="extra-small-checkbox"
            size="xs"
        />
        <span>Extra Small Checkbox</span>
    </div>
    <div class="flex items-center gap-2">
        <UiCheckbox
            v-model="isChecked"
            name="small-checkbox"
            size="sm"
        />
        <span>Small Checkbox</span>
    </div>
    <div class="flex items-center gap-2">
        <UiCheckbox
            v-model="isChecked"
            name="large-checkbox"
            size="lg"
        />
        <span>Large Checkbox</span>
    </div>

    <!-- 5. Checkbox with a custom CSS class -->
    <div class="flex items-center gap-2">
        <UiCheckbox
            v-model="isChecked"
            name="custom-class-checkbox"
            class="rounded-lg border-2 border-blue-500 bg-blue-100"
        />
        <span>Checkbox with Custom Class</span>
    </div>
</template>
