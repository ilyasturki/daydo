import { Temporal } from 'temporal-polyfill'

import type { TaskSelect } from '~~/shared/types/database/task'
import { logger } from '~~/shared/utils/logger'

export function useOverdueTasks(tasks: Ref<readonly TaskSelect[]>) {
    const dismissedOverdueTaskIds = useLocalStorage<string[]>(
        'daydo-dismissed-overdue-tasks',
        [],
    )

    function dismissTask(taskId: string) {
        const isDismissed = dismissedOverdueTaskIds.value.includes(taskId)
        if (isDismissed) {
            logger.warn(`Task is already dismissed`)
            return
        }
        dismissedOverdueTaskIds.value.push(taskId)
    }
    function retainTask(taskId: string) {
        const isDismissed = dismissedOverdueTaskIds.value.includes(taskId)
        if (!isDismissed) {
            logger.warn(`Task is not dismissed`)
            return
        }
        dismissedOverdueTaskIds.value = dismissedOverdueTaskIds.value.filter(
            (id) => id !== taskId,
        )
    }

    const overdueTasksAll = computed(() => {
        const today = Temporal.Now.plainDateISO()
        return tasks.value.filter((task) => {
            const isPending = task.status === 'pending'
            const isPassed = Temporal.PlainDate.compare(task.date, today) < 0
            return isPending && isPassed
        })
    })
    const overdueTasksAllSorted = useSorted(overdueTasksAll, (a, b) => {
        return Temporal.PlainDate.compare(a.date, b.date)
    })
    const overdueTasks = useArrayFilter(overdueTasksAllSorted, (task) => {
        const isDismissed = dismissedOverdueTaskIds.value.includes(task.id)
        return !isDismissed
    })

    return {
        overdueTasks,
        overdueTasksAll: overdueTasksAllSorted,
        dismissTask,
        retainTask,
    }
}
