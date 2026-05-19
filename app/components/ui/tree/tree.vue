<script setup lang="ts" generic="T extends object = object">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Tree } from 'reka-ui/namespaced'

import type { RootTreeNode, TreeNode } from '~/components/ui/tree/tree-types'
import { logger } from '~~/shared/utils/logger'
import TreeItem from './tree-item.vue'
import { treeVariants } from './tree-variants'

type TNode = TreeNode<T>
type TRoot = RootTreeNode<T>
interface TreeProps {
    rootNode: TRoot

    class?: ClassValue
    itemClass?: ClassValue
}
interface TreeEmits {
    select: [item: TNode]
}

const selectedItem = defineModel<TNode>('selectedItem')
const props = defineProps<TreeProps>()
const emit = defineEmits<TreeEmits>()

const expandedItems = ref<string[]>([])
// TODO: Doesn't work well
// const expandedItems = defineModel<string[]>('expandedItems', {
//     default: () => <string[]>[],
// })

function expandItem(item: TreeNode) {
    const key = item.id
    if (expandedItems.value.includes(key)) {
        logger.verbose('Collapsing item:', key)
        expandedItems.value = expandedItems.value.filter((id) => id !== key)
    } else {
        logger.verbose('Expanding item:', key)
        expandedItems.value.push(key)
    }
}

const { root } = treeVariants()
</script>

<template>
    <Tree.Root
        v-slot="{ flattenItems }"
        v-model="selectedItem"
        v-model:expanded="expandedItems"
        :items="props.rootNode.children"
        :get-key="(item) => item.id"
        selection-behavior="replace"
        :class="root({ class: props.class })"
    >
        <TreeItem
            v-for="item in flattenItems"
            :key="item._id"
            :item="item"
            :class="props.itemClass"
            @select="(item) => emit('select', item)"
            @manual-expand="expandItem"
        />
    </Tree.Root>
</template>
