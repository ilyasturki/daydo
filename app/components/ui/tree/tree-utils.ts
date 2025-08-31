import type {
    FolderNode,
    LeafNode,
    RootTreeNode,
    TreeNode,
} from '~/components/ui/tree/tree-types'

/**
 * Special identifier for root tree nodes
 * Used when a folder or note has no parent (is at the root level)
 */
export const ROOT_TREE_NODE_ID = '__ROOT_TREE_NODE__' as const

export type RootTreeNodeId = typeof ROOT_TREE_NODE_ID

export function isFolder(node: TreeNode): node is FolderNode {
    return node.children !== undefined
}
export function isNote(node: TreeNode): node is LeafNode {
    return node.children === undefined
}
export function isRootNode(node: TreeNode): node is RootTreeNode {
    return node.id === ROOT_TREE_NODE_ID
}

export function createRootNode(children: TreeNode[]): RootTreeNode {
    return {
        id: ROOT_TREE_NODE_ID,
        label: '',
        children,
    }
}
