export type SSETasks = (
    | { action: 'add'; payload: TaskSelect }
    | { action: 'remove'; payload: TaskDelete }
    | { action: 'update'; payload: { id: string; fields: TaskUpdate } }
    | { action: 'batch-update'; payload: TaskBatchUpdate }
) & { clientId?: string }
