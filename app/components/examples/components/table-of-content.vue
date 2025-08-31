<script lang="ts" setup>
import Button from '~/components/ui/button/button.vue'

export interface TableOfContentItem {
    label: string
    link: Link
}

export interface TableOfContentProps {
    title: TableOfContentItem
    items: TableOfContentItem[]
    buttonComponent?: Component
}

const props = withDefaults(defineProps<TableOfContentProps>(), {
    buttonComponent: Button,
})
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
                        class="inline-flex justify-start"
                    >
                        {{ props.title.label }}
                    </component>
                </h3>
            </li>
            <li
                v-for="item in props.items"
                :key="item.label"
            >
                <component
                    :is="props.buttonComponent"
                    :href="item.link"
                    intent="lighted"
                    size="sm"
                    class="inline-flex justify-start"
                >
                    {{ item.label }}
                </component>
            </li>
        </ul>
    </nav>
</template>
