import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'
import { parse } from 'valibot'
import { useSessionStorage } from '@vueuse/core'

import type {
    TaskInsert,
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

export function useLocalTasks() {
    const tasks = useSessionStorage<TaskSelect[]>('tasks', [])
    const userId = useSessionStorage<string>('localUserId', crypto.randomUUID())

    // Add example tasks if no tasks exist for today
    onMounted(() => {
        const today = Temporal.Now.plainDateISO().toString()
        const todayTasks = tasks.value.filter((task) => task.date === today)

        if (todayTasks.length === 0) {
            addExampleTasks(today)
        }
    })

    function addTask(task: Omit<TaskInsert, 'userId'>) {
        const taskToSend = parse(TaskInsertSchema, {
            ...task,
            userId: userId.value,
        })

        const validatedTask = parse(TaskInsertSchema, taskToSend)
        const taskSelect = insertOutputToSelect(validatedTask)
        tasks.value.push(taskSelect)
    }

    function removeTask(id: string) {
        const index = tasks.value.findIndex((t) => t.id === id)
        if (index === -1) {
            logger.error('Cannot remove task. Task not found', id)
            return
        }

        tasks.value.splice(index, 1)
    }

    function updateTask(id: string, fields: TaskUpdate) {
        const taskIndex = tasks.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            logger.error('Cannot update task. Task not found', id)
            return
        }
        const task = tasks.value.at(taskIndex)
        if (!task) {
            logger.error('Cannot update task. Task not found', id)
            return
        }

        const validatedFields = parse(TaskUpdateSchema, fields)
        const taskFields = updateToPartialSelect(validatedFields)
        tasks.value = tasks.value.with(taskIndex, {
            ...task,
            ...taskFields,
            updatedAt: Temporal.Now.instant().toString(),
        })
    }

    function addExampleTasks(date: string) {
        const sortKeyA = generateKeyBetween(undefined, undefined)
        addTask({
            title: 'Welcome to DayDo! 👋',
            description:
                'Get started by adding your first task. Click the + button to add a new task.',
            date,
            sortKey: sortKeyA,
            status: 'pending',
        })
        const sortKeyB = generateKeyBetween(sortKeyA, undefined)
        addTask({
            title: 'Try completing a task',
            description:
                'Click the checkbox if the top left of the task to mark it as complete.',
            date,
            sortKey: sortKeyB,
            status: 'pending',
        })
        const sortKeyC = generateKeyBetween(sortKeyB, undefined)
        addTask({
            title: 'Example completed task',
            description:
                'This is what a completed task looks like. You can still edit or delete it via the context menu.',
            date,
            sortKey: sortKeyC,
            status: 'completed',
        })
    }

    return {
        tasks: readonly(tasks),

        addTask,
        removeTask,
        updateTask,
    }
}
