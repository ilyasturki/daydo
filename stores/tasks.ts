import { Temporal } from 'temporal-polyfill'
import type { InsertTask, SelectTask } from '@/server/db/types'
import debounce from 'lodash/debounce'

export const useTasksStore = defineStoreComposable('tasks', () => {
    const taskList = ref<SelectTask[]>([])
    const tasksLoaded = ref(false)

    useFetch(`/api/tasks`).then((data) => {
        taskList.value = data.data.value ?? []
        tasksLoaded.value = true
    })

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
        log('Tasks SSE', newTasks)
        taskList.value = newTasks
    })

    async function addTask(task: InsertTask) {
        taskList.value.push({
            id: crypto.randomUUID(),
            createdAt: Temporal.Now.instant().epochSeconds,
            ...task,
            index: task.index ?? null,
            title: task.title ?? null,
            description: task.description ?? null,
            status: task.status ?? null,
        })
        await $fetch('/api/tasks', {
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
        })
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

    type UpdateTask = Partial<Omit<SelectTask, 'createdAt' | 'id'>>

    async function updateTask(id: string, taskData: UpdateTask) {
        const taskIndex = taskList.value.findIndex((t) => t.id === id)
        if (taskIndex === -1) {
            console.error('Task not found for update')
            return
        }

        const taskBeforeUpdate = { ...taskList.value[taskIndex] }
        taskList.value[taskIndex] = {
            ...taskBeforeUpdate,
            ...taskData,
        }
        const undo = () => {
            taskList.value[taskIndex] = taskBeforeUpdate
        }

        await debouncedPatchRequest(id, taskData, undo)
    }

    async function patchRequest(
        id: string,
        taskData: UpdateTask,
        undo: () => void,
    ) {
        await $fetch(`/api/tasks/${id}`, {
            method: 'PATCH',
            body: taskData,
            async onResponse({ response }) {
                // Check if response is successful
                if (response.ok && response._data.success) {
                    log('task updated')
                    return
                }

                console.error('Error updating task :', response.statusText)
                undo()
            },
        })
    }

    const debouncedPatchRequest = debounce(patchRequest, 500)

    return {
        taskList,
        tasksLoaded,

        addTask,
        deleteTask,
        updateTask,
    }
})
