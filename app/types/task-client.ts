export type TaskSelectClient = TaskSelect
export type TaskInsertClient = Omit<TaskInsert, 'userId'>
export type TaskUpdateClient = Omit<TaskUpdate, 'userId'>
export type TaskUpdatePayloadClient = { id: string; fields: TaskUpdateClient }
