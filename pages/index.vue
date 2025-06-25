<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

const today = Temporal.Now.plainDateISO()
await navigateTo(`/tasks/${today.toString()}`)
</script>

<template>
    <h1>HOME</h1>
</template>
