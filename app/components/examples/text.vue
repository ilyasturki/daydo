<script setup lang="ts">
import Text from '~/components/ui/text/text.vue'
</script>

<template>
    <Text>This is default text.</Text>

    <Text
        as="h1"
        intent="title"
        size="xl"
    >
        This is a Main Title.
    </Text>

    <Text
        as="h2"
        intent="subtitle"
        size="lg"
    >
        This is a Subtitle.
    </Text>

    <Text
        as="p"
        intent="secondary"
    >
        Accent text with a different color.
    </Text>

    <Text
        as="p"
        intent="muted"
        size="xs"
    >
        Small muted text indicating a disabled or example state.
    </Text>

    <Text
        as="p"
        intent="error"
    >
        Error text indicating a problem.
    </Text>

    <Text
        as="h3"
        intent="default"
        class="bg-yellow-300 text-yellow-950 dark:bg-yellow-100 dark:text-yellow-900"
    >
        Heading 3 with a custom text and background color.
    </Text>
</template>
