<template>
    <UiText>This is default text.</UiText>

    <UiText
        as="h1"
        intent="title"
        size="xl"
    >
        This is a Main Title.
    </UiText>

    <UiText
        as="h2"
        intent="subtitle"
        size="lg"
    >
        This is a Subtitle.
    </UiText>

    <UiText
        as="p"
        intent="secondary"
    >
        Accent text with a different color.
    </UiText>

    <UiText
        as="p"
        intent="muted"
        size="xs"
    >
        Small muted text indicating a disabled or example state.
    </UiText>

    <UiText
        as="p"
        intent="error"
    >
        Error text indicating a problem.
    </UiText>

    <UiText
        as="h3"
        intent="default"
        class="bg-yellow-300 text-yellow-950 dark:bg-yellow-100 dark:text-yellow-900"
    >
        Heading 3 with a custom text and background color.
    </UiText>
</template>
