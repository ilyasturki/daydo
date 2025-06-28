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

    return {
        tasks: readonly(tasks),

        addTask,
        removeTask,
        updateTask,
    }
}
