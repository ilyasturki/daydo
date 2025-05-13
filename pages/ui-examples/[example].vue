<script lang="ts" setup>
import ButtonExamples from '@/components/examples/button.vue'
import SelectExamples from '@/components/examples/select.vue'
import CheckboxExamples from '@/components/examples/checkbox.vue'
import EmptyExample from '@/components/examples/empty-example.vue'
import InputExamples from '@/components/examples/input.vue'
import TextExamples from '@/components/examples/text.vue'
import SwitchExamples from '@/components/examples/switch.vue'
import DialogExamples from '@/components/examples/dialog.vue'
// import ComboboxExamples from '@/components/examples/combobox.vue'

import type { SelectItem } from '@/components/ui/select.vue'
import TableOfContent, {
    type TableOfContentItem,
} from '@/components/examples/components/table-of-content.vue'
import { capitalCase } from 'change-case'
import { UiDialogClose } from '#components'
import { breakpointsTailwind } from '@vueuse/core'

const route = useRoute()

const emptyExample = { value: 'empty', link: '/ui-examples/empty' }

const selectExamples: SelectItem[] = [
    { value: 'button', link: '/ui-examples/button' },
    { value: 'select', link: '/ui-examples/select' },
    { value: 'input', link: '/ui-examples/input' },
    { value: 'text', link: '/ui-examples/text' },
    { value: 'checkbox', link: '/ui-examples/checkbox' },
    { value: 'switch', link: '/ui-examples/switch' },
    { value: 'dialog', link: '/ui-examples/dialog' },
    // { value: 'combobox', link: '/ui-examples/combobox' },
]

const examplesRouteParameters = selectExamples.map((item) => item.value)

const selectedComponent = ref(route.params.example as string)
if (!examplesRouteParameters.includes(selectedComponent.value)) {
    logger.warn('No component passed as paramater, defaulting to Button.')
    await navigateTo('/ui-examples/button')
}

const selectedExample = computed(() => {
    return (
        selectExamples.find((item) => item.value === selectedComponent.value)
        || emptyExample
    )
})
const selectedExampleLink = computed<TableOfContentItem>(() => {
    return {
        label: capitalCase(selectedExample.value.value),
        // TODO: fix this. Should not have ''
        link: selectedExample.value.link || '',
    }
})

const component = computed(() => {
    switch (selectedComponent.value) {
        case 'button':
            return ButtonExamples
        case 'select':
            return SelectExamples
        case 'input':
            return InputExamples
        case 'text':
            return TextExamples
        case 'checkbox':
            return CheckboxExamples
        case 'switch':
            return SwitchExamples
        case 'dialog':
            return DialogExamples
        // case 'combobox':
        //     return ComboboxExamples
        default:
            return EmptyExample
    }
})

const componentContainer = useTemplateRef('component-container')
const links = ref<TableOfContentItem[]>([])

onMounted(() => {
    if (!componentContainer.value) {
        logger.warn('No current component found.')
        return
    }

    const headings = componentContainer.value.querySelectorAll(
        'h1, h2, h3, h4, h5, h6',
    )

    Array.from(headings).forEach((el) => {
        const id = el.parentElement?.id
        if (id === undefined) {
            logger.warn('No ID found for heading element.')
            return
        }
        const label = el.textContent?.trim()
        if (label === undefined) {
            logger.warn('No label found for heading element.')
            return
        }
        links.value.push({
            // level: el.tagName.toLowerCase(),
            link: `#${id}`,
            label,
        })
    })
})

const isHomeButtonSquared = computed(() => {
    const breakpoints = useBreakpoints(breakpointsTailwind)
    return !breakpoints.greaterOrEqual('sm').value
})
</script>

<template>
    <div class="flex flex-col gap-5 p-5">
        <header class="grid w-full grid-cols-3 justify-items-center">
            <UiButton
                aria-label="Return to Home"
                intent="ghost"
                icon="undo"
                href="/"
                :is-squared="isHomeButtonSquared"
                class="w-fit gap-2 justify-self-start"
            >
                <span class="hidden sm:inline">Return to Home</span>
            </UiButton>

            <h1>
                <UiSelect
                    v-model="selectedComponent"
                    placeholder="Choose Example ..."
                    label="Component Example Selection"
                    :items="selectExamples"
                    intent="soft"
                    size="lg"
                    class="w-fit min-w-50"
                />
            </h1>

            <UiDialog
                title="Table of Content"
                :show-title="false"
                :description="`Table of Content for the page ${selectedExample}`"
                :show-description="false"
                :trigger-props="{
                    'aria-label': 'Open table of content',
                    intent: 'ghost',
                    icon: 'menu',
                    isSquared: true,
                    class: 'justify-self-end md:hidden',
                }"
                position="bottom"
                :close-auto-focus="false"
            >
                <TableOfContent
                    :title="selectedExampleLink"
                    :items="links"
                    :button-component="UiDialogClose"
                />
            </UiDialog>
        </header>

        <div
            class="grid w-full justify-items-center gap-8 md:grid-cols-4 xl:grid-cols-6"
        >
            <main
                ref="component-container"
                class="flex w-full flex-col items-center gap-5 md:col-span-2 md:col-start-2 xl:col-start-3"
            >
                <component :is="component" />
            </main>

            <TableOfContent
                :title="selectedExampleLink"
                :items="links"
                class="hidden md:sticky md:top-4 md:flex md:h-fit md:justify-self-start"
            />
        </div>
    </div>
</template>
