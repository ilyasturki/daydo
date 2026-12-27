import type { TaskSSE } from './database/task'

declare module 'nitropack/types' {
    interface NitroRuntimeHooks {
        'tasks:sse:add': (userId: string, clientId: string) => void
        'tasks:sse:remove': (userId: string, clientId: string) => void
        'tasks:sse:broadcast': (userId: string, payload: TaskSSE) => void
        'session:revoked': (userId: string) => void
        // String contains the client UUID
        [key: `tasks:sse:event:${string}`]: (payload: TaskSSE) => void
    }
}

export type SSEType<TSelect, TUpdate> = (
    | { action: 'add'; payload: TSelect }
    | {
          action: 'remove'
          payload: {
              id: TSelect['id']
          }
      }
    | {
          action: 'update'
          payload: {
              id: TSelect['id']
              fields: TUpdate
          }
      }
) & { clientId?: string }
