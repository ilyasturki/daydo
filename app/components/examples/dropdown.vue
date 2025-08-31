<script lang="ts" setup>
import { capitalCase, constantCase } from 'change-case'

import type { DropdownMenuItem } from '~/components/ui/dropdown-menu.vue'
import DropdownMenu from '~/components/ui/dropdown-menu.vue'
import { menuVariants } from '~/components/ui/select/menu-variants'
import { useToast } from '~/components/ui/toast/use-toast'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'

const { toastInfo } = useToast()

const items: DropdownMenuItem[] = [
    {
        value: 'New Tab',
        label: 'New Tab',
        select: () => {
            toastInfo({ title: 'New Tab !' })
        },
        icon: 'plus',
    },
    {
        value: 'New Window',
        label: 'New Window',
        select: () => {
            toastInfo({ title: 'New Window !' })
        },
    },
    {
        value: 'Open Location',
        label: 'Open Location',
        select: () => {
            toastInfo({ title: 'Open Location !' })
        },
    },
    {
        value: 'close',
        label: 'Close Dropdown',
        select: () => {
            toastInfo({ title: 'Close Dropdown !' })
        },
        icon: 'close',
    },
]

const baseItems: DropdownMenuItem[] = [
    {
        value: 'new-tab',
        select: () => {
            toastInfo({ title: 'New Tab !' })
        },
    },
    {
        value: 'new-window',
        select: () => {
            toastInfo({ title: 'New Window !' })
        },
    },
    {
        value: 'open-location',
        select: () => {
            toastInfo({ title: 'Open Location !' })
        },
    },
    {
        value: 'close-dropdown',
        select: () => {
            toastInfo({ title: 'Close Dropdown !' })
        },
    },
]
</script>

<template>
    <ExampleSection name="default">
        <DropdownMenu
            trigger-label="Dropdown"
            :items="items"
        />
        <DropdownMenu
            :trigger="{ icon: 'menu' }"
            :items="items"
        />
    </ExampleSection>

    <ExampleSection name="intents">
        <DropdownMenu
            v-for="intent in typedObjectKeys(menuVariants.variants.intent)"
            :key="intent"
            :items="items"
            :trigger-label="`${capitalCase(intent)} Dropdown`"
            :intent="intent"
        />
    </ExampleSection>
    <ExampleSection name="sizes">
        <DropdownMenu
            v-for="size in typedObjectKeys(menuVariants.variants.size)"
            :key="size"
            :items="items"
            :trigger-label="`${constantCase(size)} Dropdown`"
            :size="size"
        />
    </ExampleSection>

    <ExampleSection name="miscellaneous">
        <DropdownMenu
            :items="baseItems"
            trigger-label="Without Labels and Icons"
        />
    </ExampleSection>
</template>
