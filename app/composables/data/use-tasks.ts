import type {
    TaskInsert,
    TaskInsertOutput,
    TaskSelect,
    TaskUpdate,
} from '~~/shared/types/database/task'
import {
    insertOutputToSelect,
    updateToPartialSelect,
} from '~~/shared/types/database/task'
import {
    TaskInsertSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'
import { useTable } from '~/composables/data/use-table'

export function useTasks() {
    const { elements, isPending, add, remove, update } = useTable<
        TaskSelect,
        TaskInsert,
        TaskInsertOutput,
        TaskUpdate
    >(
        'tasks',
        TaskInsertSchema,
        TaskUpdateSchema,
        insertOutputToSelect,
        updateToPartialSelect,
    )

    return {
        tasks: elements,
        isPending,
        addTask: add,
        updateTask: update,
        removeTask: remove,
    }
}
