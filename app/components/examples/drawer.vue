<script lang="ts" setup>
import Drawer from '~/components/ui/drawer/drawer.vue'
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="drawer">
        <Drawer
            title="Simple Drawer"
            trigger-label="Simple Drawer"
        >
            Here is the main content of the drawer
        </Drawer>
    </ExampleSection>
</template>
