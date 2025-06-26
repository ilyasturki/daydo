<script lang="ts" setup>
import { Temporal } from 'temporal-polyfill'

definePageMeta({
    middleware: 'only-authenticated',
})

const currentDate = Temporal.Now.plainDateISO().toString()
await navigateTo(`/tasks/${currentDate}`)
</script>
