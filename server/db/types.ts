import { tasks } from '@/server/db/schema'
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm'

export type SelectTask = Omit<InferSelectModel<typeof tasks>, 'userId'>
export type InsertTask = Omit<InferInsertModel<typeof tasks>, 'userId'>
export type UpdateTask = Partial<Omit<SelectTask, 'createdAt' | 'id'>>
export type BatchUpdateTasks = { id: string; taskData: UpdateTask }[]
