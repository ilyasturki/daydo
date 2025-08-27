<script lang="ts" setup>
const switchState = ref(false)
const invertedSwitchState = computed({
    get: () => !switchState.value,
    set: (val) => {
        switchState.value = !val
    },
})
</script>

<template>
    <UiSwitch v-model="switchState" />
    <UiSwitch v-model="invertedSwitchState" />
</template>
