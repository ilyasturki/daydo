import type { RootTreeNodeId } from '~~/shared/utils/constants'

type NodeBase<T extends object = object> = {
    id: string
    label: string
} & T

export type LeafNode<T extends object = object> = NodeBase<T> & {
    children?: never
}
export type FolderNode<T extends object = object> = NodeBase<T> & {
    children: TreeNode<T>[]
}

export type TreeNode<T extends object = object> = FolderNode<T> | LeafNode<T>

export type RootTreeNode<T extends object = object> = FolderNode<T> & {
    id: RootTreeNodeId
}
