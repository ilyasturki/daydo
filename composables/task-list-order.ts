// function shiftOrder(
//     items: TaskSelectClient[],
//     startIndex: number,
//     shiftValue: number,
// ) {
//     const updatedItems: TaskSelectClient[] = []

//     items
//         .filter((item) => item.index >= startIndex)
//         .forEach((item) => {
//             const newIndex = item.index + shiftValue
//             if (newIndex < 0) {
//                 logger.error('Task order out of range', item)
//             }

//             updatedItems.push({
//                 ...item,
//                 index: newIndex,
//             })
//         })

//     return updatedItems
// }

export function useTaskListOrder(items: RefOrComputed<TaskSelect[]>) {
    const itemsWithIndex = useArrayFilter(
        items,
        (item): item is TaskSelectClient => item.index !== undefined,
    )
    const itemsSorted = useSorted(itemsWithIndex, (a, b) => b.index - a.index)

    const { addTask, deleteTask, batchUpdateTasks, isFetched } = useTasksStore()

    // Delete an item from the list
    async function deleteItem(id: TaskDelete) {
        // const index = itemsSorted.value.findIndex((task) => task.id === id)
        // if (index === -1) {
        //     logger.warn('Item not found', id)
        //     return
        // }

        // const removedOrder = itemsSorted.value[index].index
        // const updatedItems = shiftOrder(itemsSorted.value, removedOrder + 1, -1)

        await deleteTask(id)
        // await updateItems(updatedItems)
    }

    /**
     * Reorder all the element impacted by changing the position of an item
     * @param removedItem The item to be removed
     * @param addedIndex The position to add the item
     */
    async function reorderItems(itemId: string, addedIndex: number) {
        const orders = itemsSorted.value.map((item) => item.index)
        const minPosition = Math.min(...orders)
        const maxPosition = Math.max(...orders)

        const itemToReorder = items.value.find((item) => item.id === itemId)
        if (!itemToReorder) {
            logger.error('Item to reorder not found', itemId)
            return
        }

        const removedPosition = itemToReorder.index
        if (removedPosition === undefined) {
            logger.warn("Item doesn't have an index", itemToReorder)
            return
        }

        // Checks for errors
        if (!isBetween(removedPosition, minPosition, maxPosition)) {
            logger.error(
                'Removed position out of range',
                removedPosition,
                minPosition,
                maxPosition,
            )

            return
        } else if (!isBetween(addedIndex, minPosition, maxPosition)) {
            logger.error(
                'Added position out of range',
                addedIndex,
                minPosition,
                maxPosition,
            )

            return
        }

        const updatedItems: TaskSelectClient[] = []

        // Add the removed item to the new position
        updatedItems.push({
            ...itemToReorder,
            index: addedIndex,
        })

        // Shift items impacted up or down
        itemsSorted.value.forEach((task) => {
            if (
                removedPosition < addedIndex
                && isBetween(task.index, removedPosition + 1, addedIndex)
            ) {
                // Shift items down
                updatedItems.push({
                    ...task,
                    index: task.index - 1,
                })
            } else if (
                removedPosition > addedIndex
                && isBetween(task.index, addedIndex, removedPosition - 1)
            ) {
                // Shift items up
                updatedItems.push({
                    ...task,
                    index: task.index + 1,
                })
            }
        })

        await updateItems(updatedItems)
    }

    // Verify if the order of the items is correct
    // If not, normalize the order
    // The order should be length -1, length -2, length -3, ..., 2, 1, 0
    async function normalize() {
        const updatedItems: TaskSelectClient[] = []

        const lastIndex = itemsSorted.value.length - 1
        let index = 0
        for (const item of itemsSorted.value) {
            const expectedOrder = lastIndex - index
            const isCorrectOrder = item.index === expectedOrder

            if (!isCorrectOrder) {
                logger.warn('Task order is not correct', {
                    item,
                    expectedOrder,
                    order: item.index,
                })
                updatedItems.push({
                    ...item,
                    index: expectedOrder,
                })
            }

            ++index
        }

        if (updatedItems.length === 0) {
            // Everything is in order
            return
        }

        logger.warn(`task order should be normalized`, updatedItems)

        await updateItems(updatedItems)
    }

    async function updateItems(updatedItems: TaskSelectClient[]) {
        await batchUpdateTasks(
            updatedItems.map((item) => ({
                id: item.id,
                fields: { index: item.index },
            })),
        )
    }

    // Normalize the index of the items when the store has been loaded
    whenever(isFetched, normalize, {
        immediate: true,
    })

    return {
        itemsSorted,

        addItem: addTask,
        deleteItem,
        reorderItems,
    }
}
