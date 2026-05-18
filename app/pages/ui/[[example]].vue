<script lang="ts" setup>
import { capitalCase } from 'change-case'
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'

import type { TableOfContentItem } from '~/components/examples/components/table-of-content.vue'
import TableOfContent from '~/components/examples/components/table-of-content.vue'
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'
import Dialog from '~/components/ui/dialog/dialog.vue'
import Select from '~/components/ui/select/select.vue'

const logger = createLogger({ tag: 'ui-example', level: LogLevels.warn })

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
        value: 'anchor',
        label: 'Anchor',
        link: '/ui/anchor',
        component: defineAsyncComponent(
            () => import('~/components/examples/anchor.vue'),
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
        value: 'drawer',
        label: 'Drawer',
        link: '/ui/drawer',
        component: defineAsyncComponent(
            () => import('~/components/examples/drawer.vue'),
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
    {
        value: 'editable',
        label: 'Editable',
        link: '/ui/editable',
        component: defineAsyncComponent(
            () => import('~/components/examples/editable.vue'),
        ),
    },
    {
        value: 'tree',
        label: 'Tree',
        link: '/ui/tree',
        component: defineAsyncComponent(
            () => import('~/components/examples/tree.vue'),
        ),
    },
    {
        value: 'context-menu',
        label: 'Context Menu',
        link: '/ui/context-menu',
        component: defineAsyncComponent(
            () => import('~/components/examples/context-menu.vue'),
        ),
    },
    {
        value: 'toast',
        label: 'Toast',
        link: '/ui/toast',
        component: defineAsyncComponent(
            () => import('~/components/examples/toast.vue'),
        ),
    },
    {
        value: 'tooltip',
        label: 'Tooltip',
        link: '/ui/tooltip',
        component: defineAsyncComponent(
            () => import('~/components/examples/tooltip.vue'),
        ),
    },
    {
        value: 'splitter',
        label: 'Splitter',
        link: '/ui/splitter',
        component: defineAsyncComponent(
            () => import('~/components/examples/splitter.vue'),
        ),
    },
    {
        value: 'toggle',
        label: 'Toggle',
        link: '/ui/toggle',
        component: defineAsyncComponent(
            () => import('~/components/examples/toggle.vue'),
        ),
    },
    {
        value: 'colors',
        label: 'Colors',
        link: '/ui/colors',
        component: defineAsyncComponent(
            () => import('~/components/examples/colors.vue'),
        ),
    },
    {
        value: 'icon',
        label: 'Icon',
        link: '/ui/icon',
        component: defineAsyncComponent(
            () => import('~/components/examples/icon.vue'),
        ),
    },
]

const examplesRouteParameters = examples.map((item) => item.value)

const route = useRoute()
const exampleParam = route.params.example

function getDefaultParam() {
    if (Array.isArray(exampleParam)) {
        const [firstParam] = exampleParam
        return firstParam
    } else if (typeof exampleParam === 'string') {
        return exampleParam
    }
}
const defaultParam = getDefaultParam()

// Default page is button
if (
    defaultParam === undefined
    || !examplesRouteParameters.includes(defaultParam)
) {
    await navigateTo('/ui/button')
}
const selectedComponent = ref(defaultParam ?? 'button')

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
        if (id === undefined || id === '') {
            logger.debug('No ID found for heading element.')
            continue
        }
        const label = el.textContent?.trim()
        if (label === undefined || label === '') {
            logger.debug('No label found for heading element.')
            continue
        }
        links.value.push({
            link: `#${id}`,
            label,
        })
    }

    logger.debug('Table of Content links:', links.value)
})

const isHomeButtonSquared = computed(() => {
    const breakpoints = useBreakpoints(breakpointsTailwind)
    return !breakpoints.greaterOrEqual('sm').value
})
</script>

<template>
    <div class="flex flex-col gap-5 p-5">
        <header class="grid w-full grid-cols-3 justify-items-center">
            <ButtonAnchor
                aria-label="Return to Home"
                icon="undo"
                :href="LANDING_ROUTE"
                :is-squared="isHomeButtonSquared"
                class="gap-2 justify-self-start"
            >
                <span class="hidden sm:inline">Return to Home</span>
            </ButtonAnchor>

            <h1>
                <Select
                    v-model="selectedComponent"
                    placeholder="Choose Example ..."
                    label="Component Example Selection"
                    aria-label="Component Example Selection"
                    :items="examples"
                    trigger-class="w-fit min-w-40"
                />
            </h1>

            <Dialog
                v-slot="{ close }"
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
                    @item-clicked="close"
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
