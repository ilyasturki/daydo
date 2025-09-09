<script lang="ts" setup>
import Anchor from '~/components/ui/anchor/anchor.vue'
import ButtonAnchor from '~/components/ui/anchor/button-anchor.vue'

export interface TableOfContentItem {
    label: string
    link: Href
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
                    <ButtonAnchor
                        :href="props.title.link"
                        size="sm"
                        class="inline-flex justify-start"
                        @click="() => emit('itemClicked', props.title)"
                    >
                        {{ props.title.label }}
                    </ButtonAnchor>
                </h3>
            </li>
            <li
                v-for="item in props.items"
                :key="item.label"
            >
                <Anchor
                    :href="item.link"
                    intent="vibrant"
                    size="sm"
                    class="inline-flex justify-start"
                    @click="() => emit('itemClicked', item)"
                >
                    {{ item.label }}
                </Anchor>
            </li>
        </ul>
    </nav>
</template>
