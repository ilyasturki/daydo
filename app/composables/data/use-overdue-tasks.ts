import { Temporal } from 'temporal-polyfill'
import { useSessionStorage, useSorted } from '@vueuse/core'

import type { TaskSelect } from '~~/shared/types/database/task'

export function useOverdueTasks(tasks: Ref<readonly TaskSelect[]>) {
    const isDismissed = useSessionStorage<boolean>(
        'daydo-overdue-tasks-dismissed',
        false,
    )

    const overdueTasks = computed(() => {
        const today = Temporal.Now.plainDateISO()
        return tasks.value.filter((task) => {
            const isPending = task.status === 'pending'
            const isPassed = Temporal.PlainDate.compare(task.date, today) < 0
            return isPending && isPassed
        })
    })
    const overdueTasksSorted = useSorted(overdueTasks, (a, b) => {
        return Temporal.PlainDate.compare(a.date, b.date)
    })

    return {
        overdueTasks: overdueTasksSorted,
        isDismissed,
    }
}
