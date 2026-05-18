import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'
import { useDebounceFn } from '@vueuse/core'

import type {
    TaskInsert,
    TaskInsertOutput,
    TaskSelect,
    TaskUpdate,
} from '~~/shared/types/database/task'

import { useRequiredUser } from '~/composables/auth/use-required-user'
import { useTable } from '~/composables/data/use-table'
import { createCrudUrls } from '~/types/crud-urls'
import { fractionalIndexSort } from '~/utils/fractionnal-indexing'
import { insertOutputToSelect } from '~~/shared/types/database/task'
import { logger } from '~~/shared/utils/logger'
import {
    TaskInsertSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'

const MAX_UNDO_HISTORY = 25

interface UndoRedoResult {
    task: TaskSelect | undefined
    focusField?: 'title' | 'description'
}

interface Command {
    execute: () => UndoRedoResult
    undo: () => UndoRedoResult
    description: string
}

export function useTasks() {
    const user = useRequiredUser()

    const {
        records: tasks,
        isPending,
        addSynchronous: add,
        removeSynchronous: remove,
        updateSynchronous: update,
    } = useTable<
        TaskSelect,
        TaskInsert,
        TaskInsertOutput,
        TaskUpdate,
        { userId: string }
    >(
        'tasks',
        createCrudUrls('/api/tasks'),
        TaskInsertSchema,
        TaskUpdateSchema,
        insertOutputToSelect,
        {
            getContextFields: () => ({ userId: user.value.id }),
        },
    )

    const undoStack = ref<Command[]>([])
    const redoStack = ref<Command[]>([])

    function updateTaskInternal(id: string, fields: TaskUpdate) {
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

        return update(id, newFields)
    }

    class AddTaskCommand implements Command {
        private addedTask: TaskSelect | undefined
        description = 'Add task'

        constructor(private taskData: Omit<TaskInsert, 'userId'>) {}

        execute(): UndoRedoResult {
            const result = add(this.taskData)
            this.addedTask = insertOutputToSelect(result)
            return { task: this.addedTask }
        }

        undo(): UndoRedoResult {
            if (!this.addedTask) {
                logger.error('Cannot undo add: task not found')
                return { task: undefined }
            }
            const removedTask = remove(this.addedTask.id)
            return { task: removedTask }
        }
    }

    class RemoveTaskCommand implements Command {
        private removedTask: TaskSelect | undefined
        description = 'Remove task'

        constructor(private taskId: string) {}

        execute(): UndoRedoResult {
            const result = remove(this.taskId)
            this.removedTask = result
            return { task: result }
        }

        undo(): UndoRedoResult {
            if (!this.removedTask) {
                logger.error('Cannot undo remove: task data not captured')
                return { task: undefined }
            }
            const addedTask = insertOutputToSelect(add(this.removedTask))
            return { task: addedTask }
        }
    }

    class UpdateTaskCommand implements Command {
        private previousTask: TaskSelect | undefined
        private focusField?: 'title' | 'description'
        description = 'Update task'

        constructor(
            private taskId: string,
            private fields: TaskUpdate,
        ) {
            if ('title' in fields && fields.title !== undefined) {
                this.focusField = 'title'
            } else if (
                'description' in fields
                && fields.description !== undefined
            ) {
                this.focusField = 'description'
            }
        }

        execute(): UndoRedoResult {
            this.previousTask = tasks.value.find((t) => t.id === this.taskId)
            if (!this.previousTask) {
                logger.error('Cannot update: task not found')
                return { task: undefined }
            }
            this.previousTask = { ...this.previousTask }

            const updatedTask = updateTaskInternal(this.taskId, this.fields)
            return {
                task: updatedTask,
                focusField: this.focusField,
            }
        }

        undo(): UndoRedoResult {
            if (!this.previousTask) {
                logger.error('Cannot undo update: previous state not captured')
                return { task: undefined }
            }

            const restoredTask = update(this.taskId, this.previousTask)
            return {
                task: restoredTask,
                focusField: this.focusField,
            }
        }
    }

    function executeCommand(command: Command) {
        const result = command.execute()
        undoStack.value.push(command)

        if (undoStack.value.length > MAX_UNDO_HISTORY) {
            undoStack.value.shift()
        }

        redoStack.value = []
        return result
    }

    function addTask(taskData: Omit<TaskInsert, 'userId'>) {
        const command = new AddTaskCommand(taskData)
        executeCommand(command)
    }

    function removeTask(id: string) {
        const command = new RemoveTaskCommand(id)
        executeCommand(command)
    }

    function updateTaskImmediate(id: string, fields: TaskUpdate) {
        const command = new UpdateTaskCommand(id, fields)
        executeCommand(command)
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

    function undo() {
        const command = undoStack.value.pop()
        if (command) {
            const result = command.undo()
            redoStack.value.push(command)

            if (redoStack.value.length > MAX_UNDO_HISTORY) {
                redoStack.value.shift()
            }
            return result
        }
    }

    function redo() {
        const command = redoStack.value.pop()
        if (command) {
            const result = command.execute()
            undoStack.value.push(command)

            if (undoStack.value.length > MAX_UNDO_HISTORY) {
                undoStack.value.shift()
            }
            return result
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
