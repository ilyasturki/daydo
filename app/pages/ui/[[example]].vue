<script lang="ts" setup>
import { capitalCase } from 'change-case'
import { breakpointsTailwind } from '@vueuse/core'

import type { TableOfContentItem } from '~/components/examples/components/table-of-content.vue'
import { logger } from '~~/shared/utils/logger'
import TableOfContent from '~/components/examples/components/table-of-content.vue'
import Button from '~/components/ui/button/button.vue'
import DialogClose from '~/components/ui/dialog/dialog-close.vue'
import Dialog from '~/components/ui/dialog/dialog.vue'
import Select from '~/components/ui/select/select.vue'

// definePageMeta({
//     middleware: 'only-dev',
// })

interface ExampleDef {
    value: string
    label: string
    link: string
    component: Component
}

const examples: ExampleDef[] = [
    {
        value: 'button',
        label: 'Button',
        link: '/ui/button',
        component: defineAsyncComponent(
            () => import('~/components/examples/button.vue'),
        ),
    },
    {
        value: 'select',
        label: 'Select',
        link: '/ui/select',
        component: defineAsyncComponent(
            () => import('~/components/examples/select.vue'),
        ),
    },
    {
        value: 'input',
        label: 'Input',
        link: '/ui/input',
        component: defineAsyncComponent(
            () => import('~/components/examples/input.vue'),
        ),
    },
    {
        value: 'text',
        label: 'Text',
        link: '/ui/text',
        component: defineAsyncComponent(
            () => import('~/components/examples/text.vue'),
        ),
    },
    {
        value: 'checkbox',
        label: 'Checkbox',
        link: '/ui/checkbox',
        component: defineAsyncComponent(
            () => import('~/components/examples/checkbox.vue'),
        ),
    },
    {
        value: 'switch',
        label: 'Switch',
        link: '/ui/switch',
        component: defineAsyncComponent(
            () => import('~/components/examples/switch.vue'),
        ),
    },
    {
        value: 'dialog',
        label: 'Dialog',
        link: '/ui/dialog',
        component: defineAsyncComponent(
            () => import('~/components/examples/dialog.vue'),
        ),
    },
    {
        value: 'combobox',
        label: 'Combobox',
        link: '/ui/combobox',
        component: defineAsyncComponent(
            () => import('~/components/examples/combobox.vue'),
        ),
    },
    {
        value: 'dropdown',
        label: 'Dropdown Menu',
        link: '/ui/dropdown',
        component: defineAsyncComponent(
            () => import('~/components/examples/dropdown.vue'),
        ),
    },
    {
        value: 'calendar',
        label: 'Calendar',
        link: '/ui/calendar',
        component: defineAsyncComponent(
            () => import('~/components/examples/calendar.vue'),
        ),
    },
    {
        value: 'popover',
        label: 'Popover',
        link: '/ui/popover',
        component: defineAsyncComponent(
            () => import('~/components/examples/popover.vue'),
        ),
    },
]

const examplesRouteParameters = examples.map((item) => item.value)

const route = useRoute()
const exampleParam = route.params.example
const param =
    Array.isArray(exampleParam) ? exampleParam[0]
    : typeof exampleParam === 'string' ? exampleParam
    : undefined

// Default page is button
if (param === undefined || !examplesRouteParameters.includes(param)) {
    await navigateTo('/ui/button')
}
const selectedComponent = ref(param || 'button')

useHead({ title: () => `${capitalCase(selectedComponent.value)} UI` })

const emptyExample: ExampleDef = {
    value: 'empty',
    label: 'Empty',
    link: '/ui/empty',
    component: defineAsyncComponent(
        () => import('~/components/examples/empty-example.vue'),
    ),
}

const currentExample = computed(() => {
    return (
        examples.find((item) => item.value === selectedComponent.value)
        ?? emptyExample
    )
})

const selectedTableOfContent = computed(() => ({
    label: currentExample.value.label,
    link: currentExample.value.link,
}))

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

    for (const el of headings) {
        const id = el.parentElement?.id
        if (id === undefined) {
            logger.warn('No ID found for heading element.')
            continue
        }
        const label = el.textContent?.trim()
        if (label === undefined) {
            logger.warn('No label found for heading element.')
            continue
        }
        links.value.push({
            link: `#${id}`,
            label,
        })
    }
})

const isHomeButtonSquared = computed(() => {
    const breakpoints = useBreakpoints(breakpointsTailwind)
    return !breakpoints.greaterOrEqual('sm').value
})
</script>

<template>
    <div class="flex flex-col gap-5 p-5">
        <header class="grid w-full grid-cols-3 justify-items-center">
            <Button
                aria-label="Return to Home"
                icon="undo"
                :href="HOME_URL"
                :is-squared="isHomeButtonSquared"
                class="justify-self-start"
                inner-class="gap-2"
            >
                <span class="hidden sm:inline">Return to Home</span>
            </Button>

            <h1>
                <Select
                    v-model="selectedComponent"
                    placeholder="Choose Example ..."
                    label="Component Example Selection"
                    :items="examples"
                    class="w-fit min-w-50"
                    aria-label="Component Example Selection"
                />
            </h1>

            <Dialog
                title="Table of Content"
                :show-title="false"
                :description="`Table of Content for the page ${currentExample}`"
                :show-description="false"
                :trigger="{
                    'aria-label': 'Open table of content',
                    icon: 'menu',
                    isSquared: true,
                    class: 'justify-self-end md:hidden',
                }"
                position="bottom"
                :close-auto-focus="false"
            >
                <TableOfContent
                    :title="selectedTableOfContent"
                    :items="links"
                    :button-component="DialogClose"
                />
            </Dialog>
        </header>

        <div
            class="grid w-full justify-items-center gap-8 md:grid-cols-4 xl:grid-cols-6"
        >
            <main
                ref="component-container"
                class="flex w-full flex-col items-center gap-5 md:col-span-2 md:col-start-2 xl:col-start-3"
            >
                <component :is="currentExample.component" />
            </main>

            <TableOfContent
                :title="selectedTableOfContent"
                :items="links"
                class="hidden md:sticky md:top-4 md:flex md:h-fit md:justify-self-start"
            />
        </div>
    </div>
</template>
