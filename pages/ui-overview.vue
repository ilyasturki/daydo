<script lang="ts" setup></script>

<template>
    <div class="m-5 flex w-lg flex-col items-center justify-center gap-5">
        <UiText
            as-child
            variant="page-title"
            class="mb-5"
        >
            <h1>Buttons</h1>
        </UiText>

        <!-- 1. Default button with a label -->
        <UiButton label="Default Button" />

        <!-- 2. Button with a different type (submit) -->
        <UiButton
            label="Submit Button"
            type="submit"
        />

        <!-- 3. Button acting as a link (using NuxtLink) -->
        <UiButton
            label="Go to Home"
            link="/auth"
        />

        <!-- 4. Button with an icon at the start -->
        <UiButton
            label="Icon at Start"
            icon="tabler:check"
            icon-position="start"
        />

        <!-- 5. Button with an icon at the end -->
        <UiButton
            label="Icon at End"
            icon="tabler:arrow-big-right-line"
            icon-position="end"
        />

        <!-- 6. Icon-only button -->
        <UiButton icon="tabler:info-hexagon" />

        <!-- 7. Button with custom icon size -->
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

        <!-- 9. Button with extra Tailwind classes -->
        <UiButton
            label="Extra Styled"
            class="bg-purple-600 text-white hover:bg-purple-700"
        />

        <!-- 10. Button with slot content -->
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
