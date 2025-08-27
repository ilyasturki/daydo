import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'
import { parse } from 'valibot'

export const useTasksLocal = () => {
    const tasks = useLocalStorage<TaskSelect[]>('tasks', [])
    const userId = useLocalStorage<string>('localUserId', crypto.randomUUID())

    // Add example tasks if no tasks exist for today
    onMounted(() => {
        const today = Temporal.Now.plainDateISO().toString()
        const todayTasks = tasks.value.filter((task) => task.date === today)

        if (todayTasks.length === 0) {
            addExampleTasks(today)
        }
    })

    async function addTask(task: TaskInsertClient) {
        const fullTask: TaskInsert = {
            ...task,
            userId: userId.value,
        }

        const parsedTask = parse(TaskInsertSchema, fullTask)
        tasks.value.push(parsedTask)
    }

    async function removeTask(id: TaskDelete) {
        const index = tasks.value.findIndex((t) => t.id === id)
        if (index === -1) {
            logger.error('Cannot remove task. Task not found', id)
            return
        }

        tasks.value.splice(index, 1)
    }

    async function updateTask({ id, fields }: TaskUpdatePayloadClient) {
        const taskIndex = tasks.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            logger.error('Cannot update task. Task not found', id)
            return
        }

        tasks.value[taskIndex] = {
            ...tasks.value[taskIndex],
            ...fields,
            updatedAt: Temporal.Now.instant().toString(),
        }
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
