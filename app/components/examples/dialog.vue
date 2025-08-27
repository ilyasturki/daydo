<script lang="ts" setup>
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="dialog">
        <UiDialog
            title="Simple Dialog"
            :show-title="false"
            trigger-label="Simple Dialog"
        >
            Here is the main content of the dialog
        </UiDialog>

        <UiDialog
            title="Dialog with Header/Footer"
            description="This is the description of the dialog"
            trigger-label="Complete Dialog"
        >
            Here is the main content of the dialog

            <UiDialogFooter close-button-label="Close Dialog" />
        </UiDialog>

        <UiDialog
            title="Dialog without close icon"
            trigger-label="Dialog without close icon"
            :close-button="false"
        >
            Here is the main content of the dialog
        </UiDialog>
    </ExampleSection>

    <ExampleSection name="positions">
        <UiDialog
            title="Center Dialog"
            trigger-label="Center"
            position="center"
        >
            This dialog is positionned at the center
        </UiDialog>
        <UiDialog
            title="Center Dialog"
            trigger-label="Top"
            position="top"
        >
            This dialog is positionned at the top
        </UiDialog>
        <UiDialog
            title="Center Dialog"
            trigger-label="Bottom"
            position="bottom"
        >
            This dialog is positionned at the bottom
        </UiDialog>
        <UiDialog
            title="Center Dialog"
            trigger-label="Right"
            position="right"
        >
            This dialog is positionned at the right
        </UiDialog>
        <UiDialog
            title="Center Dialog"
            trigger-label="Left"
            position="left"
        >
            This dialog is positionned at the left
        </UiDialog>
        <UiDialog
            title="Center Dialog"
            trigger-label="Full"
            position="full"
        >
            This dialog takes the full screen
        </UiDialog>
    </ExampleSection>
</template>
