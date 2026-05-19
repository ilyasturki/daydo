<script lang="ts" setup>
import type { Temporal } from 'temporal-polyfill'

import { useLocale } from '~/composables/use-locale'

const props = defineProps<{
    date: Temporal.PlainDate
}>()

const locale = useLocale()
</script>

<template>
    <p class="text-sm text-gray-600 dark:text-gray-400">
        <span class="font-semibold text-gray-700 dark:text-gray-300">
            Last updated:
        </span>
        {{ props.date.toLocaleString(locale) }}
    </p>
</template>
