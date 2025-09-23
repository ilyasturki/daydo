import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'
import { useDebounceFn } from '@vueuse/core'

import type {
    TaskInsert,
    TaskInsertOutput,
    TaskSelect,
    TaskUpdate,
} from '~~/shared/types/database/task'
import { insertOutputToSelect } from '~~/shared/types/database/task'
import { logger } from '~~/shared/utils/logger'
import {
    TaskInsertSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'
import { useTable } from '~/composables/data/use-table'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'

const MAX_UNDO_HISTORY = 25

interface Command {
    execute: () => Promise<unknown>
    undo: () => Promise<unknown>
    description: string
}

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
    )

    const undoStack = ref<Command[]>([])
    const redoStack = ref<Command[]>([])

    async function updateTaskInternal(id: string, fields: TaskUpdate) {
        const newDate = fields.date
        if (newDate === undefined) {
            return update(id, fields)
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

        return await update(id, newFields)
    }

    class AddTaskCommand implements Command {
        private addedTask: TaskSelect | undefined
        description = 'Add task'

        constructor(private taskData: Omit<TaskInsert, 'userId'>) {}

        async execute() {
            const result = await add(this.taskData)
            if (result) {
                this.addedTask = result
            }
            return result
        }

        async undo() {
            if (!this.addedTask) {
                logger.error('Cannot undo add: task not found')
                return
            }
            return await remove(this.addedTask.id)
        }
    }

    class RemoveTaskCommand implements Command {
        private removedTask: TaskSelect | undefined
        description = 'Remove task'

        constructor(private taskId: string) {}

        async execute() {
            // Capture task before removal
            this.removedTask = tasks.value.find((t) => t.id === this.taskId)
            if (!this.removedTask) {
                logger.error('Cannot remove: task not found')
                return
            }
            // Create a deep copy to preserve state
            this.removedTask = { ...this.removedTask }
            return await remove(this.taskId)
        }

        async undo() {
            if (!this.removedTask) {
                logger.error('Cannot undo remove: task data not captured')
                return
            }
            return await add(this.removedTask)
        }
    }

    class UpdateTaskCommand implements Command {
        private previousTask: TaskSelect | undefined
        description = 'Update task'

        constructor(
            private taskId: string,
            private fields: TaskUpdate,
        ) {}

        async execute() {
            this.previousTask = tasks.value.find((t) => t.id === this.taskId)
            if (!this.previousTask) {
                logger.error('Cannot update: task not found')
                return
            }
            // Create a deep copy to preserve state
            this.previousTask = { ...this.previousTask }

            return await updateTaskInternal(this.taskId, this.fields)
        }

        async undo() {
            if (!this.previousTask) {
                logger.error('Cannot undo update: previous state not captured')
                return
            }

            return await update(this.taskId, this.previousTask)
        }
    }

    async function executeCommand(command: Command) {
        const result = await command.execute()
        undoStack.value.push(command)

        if (undoStack.value.length > MAX_UNDO_HISTORY) {
            undoStack.value.shift()
        }

        redoStack.value = []
        return result
    }

    async function addTask(taskData: Omit<TaskInsert, 'userId'>) {
        const command = new AddTaskCommand(taskData)
        await executeCommand(command)
    }

    async function removeTask(id: string) {
        const command = new RemoveTaskCommand(id)
        await executeCommand(command)
    }

    async function updateTaskImmediate(id: string, fields: TaskUpdate) {
        const command = new UpdateTaskCommand(id, fields)
        await executeCommand(command)
    }

    const delayMs = 500
    const updateTaskDebounced = useDebounceFn(
        (id: string, fields: TaskUpdate) => updateTaskImmediate(id, fields),
        delayMs,
        {
            maxWait: 2000,
        },
    )

    function updateTask(id: string, fields: TaskUpdate) {
        const isTextUpdate = 'title' in fields || 'description' in fields
        if (isTextUpdate) {
            updateTaskDebounced(id, fields)
            return
        }

        updateTaskImmediate(id, fields)
    }

    async function undo() {
        const command = undoStack.value.pop()
        if (command) {
            await command.undo()
            redoStack.value.push(command)

            if (redoStack.value.length > MAX_UNDO_HISTORY) {
                redoStack.value.shift()
            }
        }
    }

    async function redo() {
        const command = redoStack.value.pop()
        if (command) {
            await command.execute()
            undoStack.value.push(command)

            if (undoStack.value.length > MAX_UNDO_HISTORY) {
                undoStack.value.shift()
            }
        }
    }

    return {
        isPending,
        tasks,
        addTask,
        updateTask,
        removeTask,

        undo,
        redo,
        canUndo: computed(() => undoStack.value.length > 0),
        canRedo: computed(() => redoStack.value.length > 0),
    }
}
