// TODO: remove this file
export function useTaskListOrder(items: RefOrComputed<TaskSelect[]>) {
    // Sort the items by index. The first item should be at the top of the list.
    const itemsSorted = useSorted(items, (a, b) =>
        fractionalIndexSort(a.sortKey, b.sortKey),
    )

    const { addTask, deleteTask, updateTask } = useTasksStore()

    async function reorderItems(itemId: string, addedIndex: number) {
        await updateTask(itemId, {
            index: addedIndex,
        })
    }

    return {
        itemsSorted,

        addItem: addTask,
        deleteItem: deleteTask,
        updateTask,
        reorderItems,
    }
}
