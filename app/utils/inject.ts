export const focusedTask = Symbol('focused-task')
export interface FocusedTaskContext {
    taskId: Readonly<Ref<string | undefined>>
    clearFocus: () => void
}
