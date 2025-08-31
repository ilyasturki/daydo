import type { InferInput, InferOutput } from 'valibot'

import type { SSEType } from '~~/shared/types/sse'
import type {
    TaskInsertSchema,
    TaskSelectSchema,
    TaskUpdateSchema,
} from '~~/shared/utils/valibot/task-schema'

export type TaskSelect = InferOutput<typeof TaskSelectSchema>
export type TaskInsert = InferInput<typeof TaskInsertSchema>
export type TaskInsertOutput = InferOutput<typeof TaskInsertSchema>
export type TaskUpdate = InferInput<typeof TaskUpdateSchema>
export type TaskUpdateOutput = InferOutput<typeof TaskUpdateSchema>

export type TaskInsertClient = Omit<
    InferInput<typeof TaskInsertSchema>,
    'userId'
>

export type TaskSSE = SSEType<TaskSelect, TaskUpdate>
export type TaskStatus = TaskSelect['status']

export function insertOutputToSelect(output: TaskInsertOutput): TaskSelect {
    return {
        ...output,
        // eslint-disable-next-line unicorn/no-null
        title: output.title === undefined ? null : output.title,
        description:
            // eslint-disable-next-line unicorn/no-null
            output.description === undefined ? null : output.description,
        priority: output.priority ?? 'medium',
    }
}
export function updateToPartialSelect(
    output: TaskUpdateOutput,
): Partial<TaskSelect> {
    return output
}
