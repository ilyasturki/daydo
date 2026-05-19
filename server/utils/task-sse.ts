import type { H3Event } from 'h3'

import type {
    TaskInsertOutput,
    TaskUpdate,
} from '~~/shared/types/database/task'
import { insertOutputToSelect } from '~~/shared/types/database/task'

export async function useTaskSSE(event: H3Event, userId: string) {
    const clientId = await useServerClientId(event)

    return {
        add(task: TaskInsertOutput) {
            void useNitroApp().hooks.callHook('tasks:sse:broadcast', userId, {
                action: 'add',
                payload: insertOutputToSelect(task),
                clientId,
            })
        },

        update(taskId: string, fields: TaskUpdate) {
            void useNitroApp().hooks.callHook('tasks:sse:broadcast', userId, {
                action: 'update',
                payload: { id: taskId, fields },
                clientId,
            })
        },

        remove(taskId: string) {
            void useNitroApp().hooks.callHook('tasks:sse:broadcast', userId, {
                action: 'remove',
                payload: { id: taskId },
                clientId,
            })
        },
    }
}
