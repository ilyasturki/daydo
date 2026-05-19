/**
 * Retrieves the keys of an object as an array of its own property names,
 * with the keys strongly typed to match the keys of the provided object.
 */
export function typedObjectKeys<T extends object>(obj: T): (keyof T)[] {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return Object.keys(obj) as (keyof T)[]
}

export function hasChanges<T extends object>(
    current: T,
    incoming: Partial<T>,
): boolean {
    for (const key in incoming) {
        if (current[key] !== incoming[key]) return true
    }
    return false
}
