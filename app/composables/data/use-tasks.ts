import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'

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
import { logger } from '~~/shared/utils/logger'
import {
    TaskInsertSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'
import { useTable } from '~/composables/data/use-table'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'

export function useTasks() {
    const {
        elements: tasks,
        isPending,
        add,
        remove,
        update,
    } = useTable<TaskSelect, TaskInsert, TaskInsertOutput, TaskUpdate>(
        'tasks',
        TaskInsertSchema,
        TaskUpdateSchema,
        insertOutputToSelect,
        updateToPartialSelect,
    )

    function updateTask(id: string, fields: TaskUpdate) {
        const newDate = fields.date
        if (newDate === undefined) {
            update(id, fields)
            return
        }

        const task = tasks.value.find((t) => t.id === id)
        if (task === undefined) {
            logger.error('updateTask: Task not found')
            return
        }

        const tasksNewDate = tasks.value
            .filter((t) => {
                const taskDate = Temporal.PlainDate.from(t.date)
                return taskDate.equals(newDate)
            })
            .filter((t) => t.status === task.status)
            .toSorted((a, b) => fractionalIndexSort(a.sortKey, b.sortKey))

        const [firstTask] = tasksNewDate
        const sortKeyBelow = firstTask?.sortKey ?? undefined
        const sortKey = generateKeyBetween(undefined, sortKeyBelow)
        const newFields: TaskUpdate = {
            ...fields,
            date: newDate.toString(),
            sortKey,
        }

        update(id, newFields)
    }

    return {
        isPending,

        tasks,
        addTask: add,
        updateTask,
        removeTask: remove,
    }
}
