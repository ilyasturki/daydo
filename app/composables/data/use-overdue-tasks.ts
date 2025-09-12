import { Temporal } from 'temporal-polyfill'

import type { TaskSelect } from '~~/shared/types/database/task'

export function useOverdueTasks(tasks: Ref<readonly TaskSelect[]>) {
    const dismissedOverdueTaskIds = useLocalStorage<string[]>(
        'daydo-dismissed-overdue-tasks',
        [],
    )

    function dismissOverdueTask(taskId: string) {
        if (!dismissedOverdueTaskIds.value.includes(taskId)) {
            dismissedOverdueTaskIds.value.push(taskId)
        }
    }

    const overdueTasks = computed(() => {
        return tasks.value.filter((task) => {
            if (task.status !== 'pending') {
                return false
            }

            const taskDate = Temporal.PlainDate.from(task.date)
            const result = Temporal.PlainDate.compare(
                taskDate,
                Temporal.Now.plainDateISO(),
            )
            const isOverdue = result < 0
            return isOverdue
        })
    })

    return {
        overdueTasks,
        dismissOverdueTask,
    }
}
