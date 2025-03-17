<script lang="ts" setup>
definePageMeta({
    middleware: 'only-dev',
})
</script>

<template>
    <div class="m-5 flex w-lg flex-col items-center justify-center gap-5">
        <UiText
            as-child
            variant="page-title"
            class="mb-5"
        >
            <h1>Buttons</h1>
        </UiText>

        <UiButton label="Default Button" />

        <!-- Link -->
        <UiButton
            label="Go to Home"
            link="/auth"
        />

        <UiButton
            label="Icon at Start"
            icon="tabler:check"
            icon-position="start"
        />

        <UiButton
            label="Icon at End"
            icon="tabler:arrow-big-right-line"
            icon-position="end"
        />

        <!-- 6. Icon-only -->
        <UiButton icon="tabler:info-hexagon" />

        <UiButton
            label="Custom Icon Size"
            icon="tabler:star"
            icon-size="2em"
        />

        <UiButton
            label="Small Button"
            size="xs"
        />
        <UiButton
            label="Large Button"
            size="lg"
        />

        <UiButton
            label="Extra Styled"
            class="bg-purple-600 text-white hover:bg-purple-700"
        />

        <UiButton label="Slot Example">
            <span class="ml-2 text-sm italic">(Additional Slot Content)</span>
        </UiButton>

        <!-- Empty Button -->
        <UiButton />

        <UiButton
            label="Go To Overview"
            link="/ui-overview"
            variant="link"
        />

        <UiButton
            label="Link with Icon"
            link="/ui-overview"
            icon="tabler:external-link"
            variant="link"
        />

        <UiButton
            label="Full Width Button"
            class="w-full"
        />
    </div>
</template>
