<script setup lang="ts">
import Icon from '~/components/ui/icon.vue'
import Text from '~/components/ui/text/text.vue'
</script>

<template>
    <div
        class="mt-2 flex items-center justify-center gap-5 text-gray-500 dark:text-gray-400"
    >
        <div>
            <Icon
                name="line-md:close-circle"
                class="size-16"
            />
        </div>

        <div>
            <Text class="font-medium text-gray-500 dark:text-gray-400">
                No Tasks Today
            </Text>
        </div>
    </div>
</template>
