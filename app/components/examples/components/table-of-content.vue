<script lang="ts" setup>
import { UiButton } from '#components'

export type TableOfContentItem = {
    label: string
    link: Link
}

const props = withDefaults(
    defineProps<{
        title: TableOfContentItem
        items: TableOfContentItem[]
        buttonComponent?: Component
    }>(),
    {
        buttonComponent: UiButton,
    },
)
</script>

<template>
    <nav>
        <ul class="flex flex-col justify-start gap-1 text-sm">
            <li>
                <h3>
                    <component
                        :is="props.buttonComponent"
                        :href="props.title.link"
                        size="sm"
                        outer-class="inline-flex justify-start"
                    >
                        {{ props.title.label }}
                    </component>
                </h3>
            </li>
            <li
                v-for="item of props.items"
                :key="item.label"
            >
                <component
                    :is="props.buttonComponent"
                    :href="item.link"
                    intent="lighted"
                    size="sm"
                    outer-class="inline-flex justify-start"
                >
                    {{ item.label }}
                </component>
            </li>
        </ul>
    </nav>
</template>
