<script setup lang="ts">
const props = defineProps<{
    label?: string
    data: unknown
}>()

const prettyVariables = computed(() => JSON.stringify(props.data, null, 2))
</script>

<template>
    <DevOnly>
        <div>
            <p>{{ label }}</p>
            <pre class="text-xs">{{ prettyVariables }}</pre>
        </div>
    </DevOnly>
</template>
