import { tasks } from '@/server/db/schema'
import type { InferSelectModel } from 'drizzle-orm'

export type Task = Omit<InferSelectModel<typeof tasks>, 'userId'>
