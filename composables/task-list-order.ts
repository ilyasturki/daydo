import type { InsertTask, SelectTask } from '~/server/db/types'

function shiftOrder(
    items: SelectTask[],
    startIndex: number,
    shiftValue: number,
) {
    const updatedItems: SelectTask[] = []

    items
        .filter((item) => item.index >= startIndex)
        .forEach((item) => {
            const newIndex = item.index + shiftValue

            if (newIndex < 0) {
                console.error('Task order out of range', item)
            }

            updatedItems.push({
                ...item,
                index: newIndex,
            })
        })

    return updatedItems
}

export function useTaskListOrder(items: Ref<SelectTask[]>) {
    const itemsSorted = useSorted(items, (a, b) => a.index - b.index)

    const { addTask, deleteTask, updateTasks, tasksLoaded } = useTasksStore()

    // Add a new item to the list
    async function addItem(task: InsertTask) {
        const updatedTasks = shiftOrder(itemsSorted.value, task.index, 1)
        await updateItems(updatedTasks)

        await addTask(task)
    }

    // Delete an item from the list
    async function deleteItem(id: string) {
        const index = itemsSorted.value.findIndex((task) => task.id === id)
        if (index === -1) {
            console.warn('Item not found', id)
            return
        }

        const removedOrder = itemsSorted.value[index].index
        const updatedItems = shiftOrder(itemsSorted.value, removedOrder + 1, -1)

        await deleteTask(id)
        await updateItems(updatedItems)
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

        const itemToReorder = itemsSorted.value.find(
            (item) => item.id === itemId,
        )
        if (!itemToReorder) {
            console.error('Item to reorder not found', itemId)
            return
        }

        const removedPosition = itemToReorder.index

        // Checks for errors
        if (!isBetween(removedPosition, minPosition, maxPosition)) {
            console.error(
                'Removed position out of range',
                removedPosition,
                minPosition,
                maxPosition,
            )

            return
        } else if (!isBetween(addedIndex, minPosition, maxPosition)) {
            console.error(
                'Added position out of range',
                addedIndex,
                minPosition,
                maxPosition,
            )

            return
        }

        const updatedItems: SelectTask[] = []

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
    // The order should be 0, 1, 2, 3, ...
    async function normalize() {
        const updatedItems: SelectTask[] = []

        let index = 0
        for (const item of itemsSorted.value) {
            const expectedOrder = index
            const isCorrectOrder = item.index === expectedOrder

            if (!isCorrectOrder) {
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

        console.warn(`task order should be normalized`, updatedItems)

        await updateItems(updatedItems)
    }

    async function updateItems(updatedItems: SelectTask[]) {
        await updateTasks(
            updatedItems.map((item) => ({
                id: item.id,
                fields: { index: item.index },
            })),
        )
    }

    // Normalize the index of the items when the store has been loaded
    whenever(tasksLoaded, normalize, {
        immediate: true,
    })

    return {
        itemsSorted,

        addItem,
        deleteItem,
        reorderItems,
    }
}
