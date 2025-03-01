import {
    TaskBatchUpdate,
    TaskDelete,
    TaskInsert,
    TaskUpdate,
} from '~/types/tasks'

export type SSETasks = (
    | { action: 'add'; payload: TaskInsert }
    | { action: 'remove'; payload: TaskDelete }
    | { action: 'update'; payload: TaskUpdate }
    | { action: 'batch-update'; payload: TaskBatchUpdate }
) & { clientId?: string }
