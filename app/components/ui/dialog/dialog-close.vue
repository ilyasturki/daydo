<script setup lang="ts">
import type { ButtonProps } from '~/components/ui/button/button.vue'

const props = defineProps<ButtonProps>()
</script>
<template>
    <DialogClose as-child>
        <UiButton v-bind="props">
            <slot />
        </UiButton>
    </DialogClose>
</template>
