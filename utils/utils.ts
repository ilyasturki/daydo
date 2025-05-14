/**
 * Retrieves the keys of an object as an array of its own property names,
 * with the keys strongly typed to match the keys of the provided object.
 *
 * @typeParam T - The type of the object whose keys are being retrieved.
 * @param obj - The object from which to retrieve the keys.
 * @returns An array of keys of the object, strongly typed as `keyof T`.
 */
export function typedObjectKeys<T extends object>(obj: T): Array<keyof T> {
    return Object.keys(obj) as Array<keyof T>
}
