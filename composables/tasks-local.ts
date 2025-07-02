import { generateKeyBetween } from 'fractional-indexing'
import { Temporal } from 'temporal-polyfill'
import { parse } from 'valibot'

export const useTasksLocal = () => {
    const tasks = ref<TaskSelect[]>([])

    const userId = useLocalStorage<string>('localUserId', crypto.randomUUID())

    // Load tasks from localStorage on init
    onMounted(() => {
        const stored = localStorage.getItem('tasks')
        if (stored) {
            try {
                tasks.value = JSON.parse(stored)
            } catch (error) {
                logger.error('Failed to parse tasks from localStorage', error)
            }
        }

        // Add example tasks if no tasks exist for today
        const today = Temporal.Now.plainDateISO().toString()
        const todayTasks = tasks.value.filter((task) => task.date === today)

        if (todayTasks.length === 0) {
            addExampleTasks(today)
        }
    })

    // Save tasks to localStorage whenever they change
    watch(
        tasks,
        (newTasks) => {
            localStorage.setItem('tasks', JSON.stringify(newTasks))
        },
        { deep: true },
    )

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
                'Get started by adding your first task. Click the + button or press "a" to add a new task.',
            date,
            sortKey: sortKeyA,
            status: 'pending',
        })
        const sortKeyB = generateKeyBetween(sortKeyA, undefined)
        addTask({
            title: 'Try completing a task',
            description: 'Click the checkbox to mark this task as complete.',
            date,
            sortKey: sortKeyB,
            status: 'pending',
        })
        const sortKeyC = generateKeyBetween(sortKeyB, undefined)
        addTask({
            title: 'Organize with drag & drop',
            description:
                'Move tasks with the arrow button to reorder them according to your priorities.',
            date,
            sortKey: sortKeyC,
            status: 'pending',
        })
        // const sortKeyD = generateKeyBetween(sortKeyC, undefined)
        // addTask({
        //     title: 'Use keyboard shortcuts',
        //     description:
        //         'Press "?" to see all available keyboard shortcuts for efficient task management.',
        //     date,
        //     sortKey: sortKeyD,
        //     status: 'pending',
        // })
        const sortKeyD = generateKeyBetween(sortKeyC, undefined)
        addTask({
            title: 'Example completed task',
            description:
                'This is what a completed task looks like. You can still edit or delete it.',
            date,
            sortKey: sortKeyD,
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
