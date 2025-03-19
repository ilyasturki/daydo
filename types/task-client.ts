export type TaskSelectClient = Omit<TaskSelect, 'index'> & { index: number }
export type TaskInsertClient = Omit<TaskInsert, 'userId'>
export type TaskUpdateClient = Omit<TaskUpdate, 'userId'>
export type TaskBatchUpdateClient = BatchUpdate<TaskUpdateClient>
