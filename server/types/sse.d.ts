import {
    BatchUpdateTasks,
    InsertTask,
    RemoveTask,
    UpdateTask,
} from '../db/types'

export type SSETasks = (
    | { action: 'add'; payload: InsertTask }
    | { action: 'remove'; payload: RemoveTask }
    | { action: 'update'; payload: UpdateTask }
    | { action: 'batch-update'; payload: BatchUpdateTasks }
) & { clientId?: string }
