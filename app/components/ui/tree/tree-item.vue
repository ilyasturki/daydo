<script setup lang="ts" generic="T extends object = object">
import type { FlattenedItem } from 'reka-ui'
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { Tree } from 'reka-ui/namespaced'

import type { TreeNode } from './tree-types'
import Icon from '~/components/ui/icon.vue'
import { treeVariants } from './tree-variants'

export interface TreeItemProps<TN extends TreeNode = TreeNode> {
    item: FlattenedItem<TN>

    class?: ClassValue
}
export interface TreeItemEmits<TN extends TreeNode = TreeNode> {
    select: [item: TN]
    manualExpand: [item: TN]
}

const props = defineProps<TreeItemProps<TNode>>()
const emit = defineEmits<TreeItemEmits<TNode>>()

type TNode = TreeNode<T>

const { item: itemVariant } = treeVariants()

function handleExpand() {
    emit('manualExpand', props.item.value)
}
</script>

<template>
    <Tree.Item
        v-slot="{ isExpanded }"
        :level="item.bind.level"
        :value="item.bind.value"
        :style="{
            'padding-left': `${20 * (item.level - 1) + 2}px`,
        }"
        :class="itemVariant({ class: props.class })"
        @select="emit('select', item.value)"
        @keydown.enter.prevent="handleExpand"
        @keydown.space.prevent="handleExpand"
    >
        <Icon
            v-if="item.hasChildren"
            :name="isExpanded ? 'chevron-down' : 'chevron-right'"
            class="size-5"
        />
        <span
            v-else
            class="size-5"
        ></span>
        <span>
            {{ item.value.label }}
        </span>
    </Tree.Item>
</template>
