import type { InferInput, InferOutput } from 'valibot'
import {
    TaskInsertClientSchema,
    TaskSelectClientSchema,
    TaskUpdateSchema,
} from '~/shared/valibot/task-schema'

// TODO il n'y pas de typage sur certains attribut -> status par exemple
export type TaskSelect = InferInput<typeof TaskSelectClientSchema>

export type TaskInsert = InferInput<typeof TaskInsertClientSchema>
export type TaskInsertOutput = InferOutput<typeof TaskInsertClientSchema>
export type TaskUpdate = InferInput<typeof TaskUpdateSchema>
export type TaskDelete = Pick<TaskSelect, 'id'>
export type TaskBatchUpdate = { id: string; fields: TaskUpdate }[]
