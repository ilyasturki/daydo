<script lang="ts" setup>
import Button from '~/components/ui/button/button.vue'
import NavLink from '~/components/ui/nav-link/nav-link.vue'

export interface TableOfContentItem {
    label: string
    link: Link
}

const props = defineProps<{
    title: TableOfContentItem
    items: TableOfContentItem[]
}>()
const emit = defineEmits<{
    itemClicked: [item: TableOfContentItem]
}>()
</script>

<template>
    <nav>
        <ul class="flex flex-col justify-start gap-1 text-sm">
            <li>
                <h3>
                    <Button
                        :href="props.title.link"
                        size="sm"
                        class="inline-flex justify-start"
                        @click="() => emit('itemClicked', props.title)"
                    >
                        {{ props.title.label }}
                    </Button>
                </h3>
            </li>
            <li
                v-for="item in props.items"
                :key="item.label"
            >
                <NavLink
                    :href="item.link"
                    intent="vibrant"
                    size="sm"
                    class="inline-flex justify-start"
                    @click="() => emit('itemClicked', item)"
                >
                    {{ item.label }}
                </NavLink>
            </li>
        </ul>
    </nav>
</template>
