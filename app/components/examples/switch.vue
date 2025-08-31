<script lang="ts" setup>
import Switch from '~/components/ui/switch/switch.vue'

const switchState = ref(false)
const invertedSwitchState = computed({
    get: () => !switchState.value,
    set: (val) => {
        switchState.value = !val
    },
})
</script>

<template>
    <Switch v-model="switchState" />
    <Switch v-model="invertedSwitchState" />
</template>
