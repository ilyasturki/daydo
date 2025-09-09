<script lang="ts" setup>
import DialogFooter from '~/components/ui/dialog/dialog-footer.vue'
import Dialog from '~/components/ui/dialog/dialog.vue'
import Icon from '~/components/ui/icon.vue'
import ExampleSection from './components/example-section.vue'
</script>

<template>
    <ExampleSection name="dialog">
        <Dialog
            title="Simple Dialog"
            :show-title="false"
            trigger-label="Simple Dialog"
        >
            Here is the main content of the dialog
        </Dialog>

        <Dialog
            title="Dialog with Header/Footer"
            description="This is the description of the dialog"
            trigger-label="Complete Dialog"
        >
            Here is the main content of the dialog

            <DialogFooter :show-confirm="false" />
        </Dialog>

        <Dialog
            title="Dialog without close icon"
            trigger-label="Dialog without close icon"
            :close-button="false"
        >
            Here is the main content of the dialog
        </Dialog>
    </ExampleSection>

    <ExampleSection name="positions">
        <Dialog
            title="Center Dialog"
            trigger-label="Center"
            position="center"
        >
            This dialog is positionned at the center
        </Dialog>
        <Dialog
            title="Center Dialog"
            trigger-label="Top"
            position="top"
        >
            This dialog is positionned at the top
        </Dialog>
        <Dialog
            title="Center Dialog"
            trigger-label="Bottom"
            position="bottom"
        >
            This dialog is positionned at the bottom
        </Dialog>
        <Dialog
            title="Center Dialog"
            trigger-label="Right"
            position="right"
        >
            This dialog is positionned at the right
        </Dialog>
        <Dialog
            title="Center Dialog"
            trigger-label="Left"
            position="left"
        >
            This dialog is positionned at the left
        </Dialog>
        <Dialog
            title="Center Dialog"
            trigger-label="Full"
            position="full"
        >
            This dialog takes the full screen
        </Dialog>
    </ExampleSection>

    <ExampleSection name="custom-trigger">
        <Dialog
            title="Card Trigger"
            position="center"
        >
            <template #trigger>
                <div
                    class="hover:bg-muted/50 cursor-pointer rounded-lg border p-4 transition-colors"
                >
                    <div class="flex items-center gap-2">
                        <Icon
                            name="chevron-down"
                            class="text-blue-500"
                        />
                        <div>
                            <h4 class="font-medium">Click to open dialog</h4>
                            <p class="text-sm text-muted-foreground">
                                This entire card is a trigger
                            </p>
                        </div>
                    </div>
                </div>
            </template>

            This dialog was opened by clicking on a custom card trigger.
        </Dialog>
    </ExampleSection>
</template>
