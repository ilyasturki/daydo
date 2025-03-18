<script setup lang="ts">
definePageMeta({
    layout: 'form',
})

const fruit = ref()
const fruitItems = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']
</script>

<template>
    <div>
        <UiSelect
            v-model="fruit"
            placeholder="Select a Fruit ..."
            label="Fruit Selection"
            :items="fruitItems"
        />

        <UiSeparator
            orientation="horizontal"
            class="my-5"
        />

        <div class="flex-1 bg-teal-700 p-4">Item 1</div>

        <div class="m-5 flex gap-4 divide-x-4 divide-gray-900">
            <div class="flex-1 bg-teal-700 p-4">Item 1</div>
            <div class="flex-1 bg-white p-4">Item 2</div>
            <div class="flex-1 bg-white p-4">Item 3</div>
        </div>

        <div class="grid grid-cols-3 divide-x-4 divide-teal-500">
            <div>01</div>
            <div>02</div>
            <div>03</div>
        </div>
    </div>
</template>
