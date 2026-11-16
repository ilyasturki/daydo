<script setup lang="ts">
import { useForwardProps } from 'reka-ui'
import { Dialog } from 'reka-ui/namespaced'

import type { ButtonProps } from '~/components/ui/button/button.vue'
import Button from '~/components/ui/button/button.vue'

const props = defineProps<ButtonProps>()

defineSlots<{ default: () => void }>()

const forwarded = useForwardProps(props)
</script>

<template>
    <Dialog.Close :as-child="true">
        <Button v-bind="forwarded">
            <slot />
        </Button>
    </Dialog.Close>
</template>
