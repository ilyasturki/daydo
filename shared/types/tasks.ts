import type { InferInput, InferOutput } from 'valibot'

export type TaskSelect = InferOutput<typeof TaskInsertSchema>
export type TaskInsert = InferInput<typeof TaskInsertSchema>
export type TaskUpdate = InferInput<typeof TaskUpdateSchema>
export type TaskDelete = InferInput<typeof TaskDeleteSchema>
export type TaskUpdatePayload = { id: string; fields: TaskUpdate }

export type TaskStatus = TaskSelect['status']
