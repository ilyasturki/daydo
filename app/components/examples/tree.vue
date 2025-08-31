<script lang="ts" setup>
import { createRootNode } from '~/components/ui/tree/tree-utils'
import Tree from '~/components/ui/tree/tree.vue'
import ExampleSection from './components/example-section.vue'

const fileExplorerRoot = createRootNode([
    {
        id: 'composables',
        label: 'composables',
        children: [
            {
                id: 'useAuth',
                label: 'useAuth.ts',
            },
            {
                id: 'useAuth2',
                label: 'useAuth.ts',
            },
            {
                id: 'useUser',
                label: 'useUser.ts',
            },
        ],
    },
    {
        id: 'components',
        label: 'components',
        children: [
            {
                id: 'home',
                label: 'Home',
                children: [
                    {
                        id: 'card.vue',
                        label: 'Card.vue',
                    },
                    {
                        id: 'button.vue',
                        label: 'Button.vue',
                    },
                ],
            },
        ],
    },
    {
        id: 'app.vue',
        label: 'app.vue',
    },
    {
        id: 'nuxt.config.ts',
        label: 'nuxt.config.ts',
    },
])

const simpleTreeDataRoot = createRootNode([
    {
        id: '1',
        label: 'Parent 1',
        children: [
            {
                id: '1-1',
                label: 'Child 1.1',
            },
            {
                id: '1-2',
                label: 'Child 1.2',
            },
        ],
    },
    {
        id: '2',
        label: 'Parent 2',
        children: [
            {
                id: '2-1',
                label: 'Child 2.1',
                children: [
                    {
                        id: '2-1-1',
                        label: 'Grandchild 2.1.1',
                    },
                ],
            },
        ],
    },
    {
        id: '3',
        label: 'Standalone File',
    },
])
</script>

<template>
    <ExampleSection name="default">
        <Tree
            title="Sample Tree"
            :root-node="simpleTreeDataRoot"
        />
    </ExampleSection>

    <ExampleSection name="file_explorer">
        <Tree
            title="File Explorer"
            :root-node="fileExplorerRoot"
            class="rounded-md border p-2"
        />
    </ExampleSection>

    <ExampleSection name="multiple_selection">
        <Tree
            title="Multiple Selection"
            :root-node="simpleTreeDataRoot"
            :multiple="true"
        />
    </ExampleSection>
</template>
