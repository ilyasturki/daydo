<script lang="ts" setup>
const value = ref('')
</script>

<template>
    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Enter text here"
    />

    <UiInputText
        v-model="value"
        name="test-email"
        type="email"
        placeholder="Email input"
        autocomplete="nope"
    />

    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Required input"
        required
    />
    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Readonly input"
        readonly
    />
    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Disabled input"
        disabled
    />

    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Extra Small input"
        size="xs"
    />
    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Small input"
        size="sm"
    />
    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Medium input"
        size="md"
    />
    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Large input"
        size="lg"
    />

    <UiInputText
        v-model="value"
        :name="undefined"
        placeholder="Custom styled input"
        class="border-blue-500 bg-gray-100 text-blue-700"
    />
</template>
