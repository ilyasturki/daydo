<script lang="ts" setup>
import Icon from '~/components/ui/icon.vue'
import Text from '~/components/ui/text/text.vue'
</script>

<template>
    <div class="flex flex-col items-center justify-center gap-5 p-5">
        <div>
            <Text
                intent="title"
                size="lg"
            >
                Empty
            </Text>
        </div>
        <div>
            <Icon
                size="10em"
                name="cancel"
            />
        </div>
    </div>
</template>
