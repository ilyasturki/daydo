import { Temporal } from 'temporal-polyfill'
import { tasks } from '../server/db/schema'
import type { InferSelectModel } from 'drizzle-orm'

type Task = Omit<InferSelectModel<typeof tasks>, 'userId'>

export const useTasks = async () => {
    const taskList = ref<Task[]>([])

    const { data: fetchedTasks } = await useFetch(`/api/tasks`)
    taskList.value = fetchedTasks.value ?? []

    const { data: streamedTasksStr, close } =
        useEventSource('/api/tasks/stream')
    // Fix for firefox. Otherwise, firefox shows an error message when the page is refreshed
    useEventListener('beforeunload', () => {
        close()
    })

    const streamedTasks = computed(() => {
        return streamedTasksStr.value ? JSON.parse(streamedTasksStr.value) : []
    })
    watch(streamedTasks, (newTasks) => {
        console.log('Tasks updated', newTasks)
        taskList.value = newTasks
    })

    async function addTask(task: Omit<Task, 'createdAt'>) {
        taskList.value.push({
            ...task,
            createdAt: Temporal.Now.instant().epochSeconds,
        })
        $fetch('/api/tasks', {
            method: 'POST',
            body: task,
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok && response._data.success) {
                    log('task added')
                    return
                }

                console.error('Error adding task :', response.statusText)
                taskList.value = taskList.value.filter((t) => t.id !== task.id)
            },
        }).catch(() => {})
    }
    async function deleteTask(id: string) {
        const taskToDelete = taskList.value.find((t) => t.id === id)
        if (!taskToDelete) {
            console.error('Task not found for deletion')
            return
        }
        taskList.value = taskList.value.filter((t) => t.id !== id)

        await $fetch(`/api/tasks/${id}`, {
            // Must use as any until it's resolved https://github.com/nuxt/nuxt/issues/19077
            method: 'DELETE' as any,
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok && response._data.success) {
                    log('task deleted')
                    return
                }

                console.error('Error deleting task :', response.statusText)
                taskList.value.push(taskToDelete)
            },
        })
    }

    return { taskList, addTask, deleteTask }
}
