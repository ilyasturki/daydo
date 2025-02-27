import {
    BatchUpdateTasks,
    InsertTask,
    RemoveTask,
    UpdateTask,
} from '../db/types'

export type SSETasksPayloadServer =
    | { action: 'add'; payload: InsertTask }
    | { action: 'remove'; payload: RemoveTask }
    | { action: 'update'; payload: UpdateTask }
    | { action: 'batch-update'; payload: BatchUpdateTasks }
export type SSETasksPayloadClient = SSETasksPayloadServer & { clientId: string }
