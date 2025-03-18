<script setup lang="ts">
definePageMeta({
    layout: 'form',
})

const value = ref(false)
</script>

<template>
    <div>
        <UiCheckbox
            v-model="value"
            name="test"
        />
    </div>
</template>
